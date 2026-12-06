import IntroVideo from '../components/IntroVideo/IntroVideo'
import Night from '../sections/Night'
import Story from '../sections/Story'

export default function Historia() {
  return (
    <>
      <IntroVideo first />
      <Night />
      <Story endTo="/produto" />
    </>
  )
}
