import Flipbook from '../Character/Flipbook'

export const juliaAlt = 'Júlia, 27, sitting on a wooden stool in a gray T-shirt and white socks, looking at the phone that lights her face amber'

export default function Julia({ frame }: { frame?: number }) {
  return (
    <>
      <img
        src="/assets/scene/julia-base.webp"
        srcSet="/assets/scene/julia-base.webp 320w, /assets/scene/julia-base@2x.webp 640w"
        sizes="(max-width: 700px) 70vw, 25vw"
        width={320}
        height={605}
        alt={juliaAlt}
      />
      <Flipbook frame={frame} />
    </>
  )
}
