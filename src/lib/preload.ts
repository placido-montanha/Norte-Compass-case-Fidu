const sceneAssets = ['cart-plant', 'tag-lamp', 'julia-base', 'receipt']

// resolve quando as camadas da cena estão prontas, ou depois de 1,2s no máximo
export function preloadScene(): Promise<unknown> {
  const suffix = window.devicePixelRatio > 1 && window.innerWidth > 700 ? '@2x' : ''
  const all = Promise.all(
    sceneAssets.map((name) => {
      const img = new Image()
      img.src = `/assets/scene/${name}${suffix}.webp`
      return img.decode().catch(() => undefined)
    }),
  )
  return Promise.race([all, new Promise((resolve) => setTimeout(resolve, 1200))])
}
