// Recorta as camadas da cena a partir dos originais em assets-originais/.
// Uso: node scripts/layers.mjs
import sharp from 'sharp'
import { mkdir, writeFile } from 'node:fs/promises'

const SRC = 'assets-originais'
const OUT = 'public/assets/scene'
const W = 2752
const H = 1536
await mkdir(`${OUT}/julia`, { recursive: true })

const full = `${SRC}/cena-completa.png`
const cut = `${SRC}/cena-recortada.png`
const boxes = {}

const svgMask = (w, h, body, blur = 0.8) =>
  sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}">${body}</svg>`))
    .blur(blur).png().toBuffer()

const applyMask = async (input, mask, blend = 'dest-in') =>
  sharp(input).ensureAlpha().composite([{ input: mask, blend }]).png().toBuffer()

// salva 1x e 2x, e guarda a posição da camada em % do palco
async function save(name, buf, box) {
  boxes[name] = {
    left: (box.left / W) * 100,
    top: (box.top / H) * 100,
    width: (box.width / W) * 100,
    height: (box.height / H) * 100,
  }
  const w2 = Math.min(box.width, 1800)
  for (const [suffix, width] of [['', Math.round(w2 / 2)], ['@2x', w2]]) {
    await sharp(buf).resize({ width }).webp({ quality: 80, alphaQuality: 85 }).toFile(`${OUT}/${name}${suffix}.webp`)
  }
}

// parede e chão: faixa sem objetos esticada na largura toda
for (const [name, top, height] of [['wall', 0, 1224], ['floor', 1214, 322]]) {
  const strip = await sharp(full).extract({ left: 120, top, width: 360, height }).png().toBuffer()
  await sharp(strip).resize({ width: 1600, height: Math.round(height * 0.6), fit: 'fill' })
    .blur(1.2).webp({ quality: 82 }).toFile(`${OUT}/${name}.webp`)
  boxes[name] = { left: 0, top: (top / H) * 100, width: 100, height: (height / H) * 100 }
}

// carrinho (recorte próprio, origem 660,720 600x680)
await save('cart-plant', await sharp(`${SRC}/rec-carrinho.png`).resize(600, 680).png().toBuffer(),
  { left: 660, top: 720, width: 600, height: 680 })

// nota fiscal (recorte próprio, origem 1040,1170 1460x366)
const k = 1460 / 900
const receiptPts = [[20,150],[110,155],[190,200],[340,182],[440,145],[485,138],[525,88],[610,92],[660,65],[720,15],[865,25],[880,130],[800,150],[900,226],[0,226]]
  .map(([x, y]) => [x * k, y * k])
const poly = (pts, dx = 0, dy = 0) => pts.map(([x, y]) => `${x + dx},${y + dy}`).join(' ')
const recNota = await sharp(`${SRC}/rec-nota.png`).resize(1460, 366).png().toBuffer()
await save('receipt', await applyMask(recNota, await svgMask(1460, 366, `<polygon points="${poly(receiptPts)}" fill="#fff"/>`)),
  { left: 1040, top: 1170, width: 1460, height: 366 })

// Júlia + banquinho: recorte geral menos a nota e a etiqueta
const juliaBox = { left: 1330, top: 250, width: 640, height: 1210 }
const cutBuf = await sharp(cut).ensureAlpha().png().toBuffer()
const noReceipt = await applyMask(cutBuf,
  await svgMask(W, H, `<polygon points="${poly(receiptPts, 1040, 1170)}" fill="#fff"/>`), 'dest-out')
// sobra de papel sob os pés
const clean = await applyMask(noReceipt, await svgMask(W, H, `<rect x="1520" y="1446" width="150" height="20" fill="#fff"/>`), 'dest-out')
await save('julia-base', await sharp(clean).extract(juliaBox).png().toBuffer(), juliaBox)

// etiqueta pendurada: polígono desenhado à mão
const tagBox = { left: 2050, top: 0, width: 300, height: 570 }
const tagSvg = `<polygon points="2127,150 2256,145 2310,228 2331,558 2292,562 2063,560 2075,237" fill="#fff"/>
  <rect x="2179" y="0" width="24" height="205" fill="#fff"/>`
const tag = await applyMask(await sharp(full).ensureAlpha().png().toBuffer(), await svgMask(W, H, tagSvg, 1))
await save('tag-lamp', await sharp(tag).extract(tagBox).png().toBuffer(), tagBox)

// polegar em 4 frames: o mesmo trecho deslocado alguns pixels
const thumbBox = { left: 1580, top: 632, width: 110, height: 66 }
const patch = await sharp(full).extract(thumbBox).ensureAlpha().png().toBuffer()
const soft = await svgMask(110, 66, `<ellipse cx="52" cy="31" rx="36" ry="17" fill="#fff"/>`, 5)
const frames = [[0, 0], [-4, 2], [-9, 5], [-4, 2]]
for (const [i, [dx, dy]] of frames.entries()) {
  const moved = await sharp(full)
    .extract({ ...thumbBox, left: thumbBox.left - dx, top: thumbBox.top - dy })
    .ensureAlpha().composite([{ input: soft, blend: 'dest-in' }]).png().toBuffer()
  await sharp(i === 0 ? await applyMask(patch, soft) : moved)
    .webp({ quality: 85 }).toFile(`${OUT}/julia/thumb-${i + 1}.webp`)
}
boxes.thumb = {
  left: (thumbBox.left / W) * 100, top: (thumbBox.top / H) * 100,
  width: (thumbBox.width / W) * 100, height: (thumbBox.height / H) * 100,
}

// imagem de compartilhamento
await sharp(full).resize(1200, 630, { fit: 'cover' }).jpeg({ quality: 82 }).toFile('public/og.jpg')

await mkdir('src/components/Scene', { recursive: true })
await writeFile('src/components/Scene/layers.ts',
  `// gerado por scripts/layers.mjs, posições em % do palco 2752x1536\nexport const boxes = ${JSON.stringify(boxes, null, 2)} as const\n`)
console.log('ok')
