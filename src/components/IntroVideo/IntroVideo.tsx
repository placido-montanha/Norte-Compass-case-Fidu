import { useEffect, useRef, useState } from 'react'
import { introVideo } from '../../content/numbers'
import { ScrollTrigger, scrollToTarget } from '../../lib/lenis'
import s from './IntroVideo.module.css'

const SRC = '/video/fidu-context.mp4'
const POSTER = '/video/fidu-context-poster.jpg'
// legenda opcional: só entra se o arquivo existir (hoje a narração é em inglês e o site em português)
const CAPTIONS = '/video/fidu-context.en.vtt'
export const STORY_ID = 'comeco-da-historia'

/** Vídeo de contexto: nada toca sozinho, o play é sempre um clique, com som. */
export default function IntroVideo({ first = false, sheet = false }: { first?: boolean; sheet?: boolean }) {
  const frame = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const endButton = useRef<HTMLButtonElement>(null)
  const [near, setNear] = useState(false)
  const [started, setStarted] = useState(false)
  const [ended, setEnded] = useState(false)
  const [captions, setCaptions] = useState(false)
  const Title = first ? 'h1' : 'h2'

  // só baixa os metadados quando a seção está perto da tela
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true)
        io.disconnect()
      }
    }, { rootMargin: '900px 0px' })
    io.observe(frame.current!)
    return () => io.disconnect()
  }, [])

  // o poster mexe na altura da página: recalcula o pin da noite e o celular da história
  useEffect(() => {
    const img = new Image()
    img.onload = () => ScrollTrigger.refresh()
    img.src = POSTER
  }, [])

  // pausa ao sair da tela e não retoma sozinho
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      const v = video.current
      if (v && !v.paused && e.intersectionRatio < 0.25) v.pause()
    }, { threshold: [0, 0.25] })
    io.observe(frame.current!)
    return () => io.disconnect()
  }, [])

  // legenda opcional: só acrescenta o <track> se o arquivo for mesmo um WebVTT
  useEffect(() => {
    if (!near) return
    let alive = true
    fetch(CAPTIONS).then((r) => (r.ok ? r.text() : '')).then((t) => alive && setCaptions(t.startsWith('WEBVTT'))).catch(() => {})
    return () => { alive = false }
  }, [near])

  useEffect(() => {
    if (ended) endButton.current?.focus()
  }, [ended])

  async function play() {
    const v = video.current!
    setStarted(true)
    setEnded(false)
    try {
      await v.play()
    } catch {
      /* o navegador recusou: os controles aparecem e a pessoa toca de novo */
    }
    // com Enter, o keyup chega depois do clique: se o foco já estivesse no vídeo, ele pausaria na hora
    window.setTimeout(() => v.focus({ preventScroll: true }), 400)
  }

  function toStory() {
    const target = document.getElementById(STORY_ID)
    if (!target) return
    scrollToTarget(target)
    target.focus({ preventScroll: true })
  }

  return (
    <section className={`${s.intro} ${first ? s.first : ''} ${sheet ? s.sheet : ''}`} aria-labelledby="intro-video-title">
      <div className={s.inner}>
        <p className="md">{introVideo.label}</p>
        <Title id="intro-video-title" className={s.title}>{introVideo.title}</Title>

        <div ref={frame} className={s.frame}>
          <video
            ref={video}
            className={s.video}
            src={near ? SRC : undefined}
            poster={POSTER}
            preload="metadata"
            playsInline
            controls={started}
            aria-label={introVideo.title}
            onEnded={() => setEnded(true)}
          >
            {captions && <track kind="subtitles" srcLang="en" label="English" src={CAPTIONS} />}
          </video>

          {!started && (
            <button type="button" className={s.play} onClick={play} aria-label={introVideo.play}>
              <span className={s.disc} aria-hidden="true">
                <svg viewBox="0 0 24 24" width="34" height="34"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
              </span>
              <span className={s.duration}>{introVideo.duration}</span>
            </button>
          )}

          {ended && (
            <div className={s.end}>
              <button ref={endButton} type="button" className="btn" onClick={toStory}>{introVideo.toStory}</button>
              <button type="button" className={s.again} onClick={play}>{introVideo.replay}</button>
            </div>
          )}
        </div>

        <a className={s.skip} href={`#${STORY_ID}`} onClick={(e) => { e.preventDefault(); toStory() }}>{introVideo.skip}</a>
      </div>
    </section>
  )
}
