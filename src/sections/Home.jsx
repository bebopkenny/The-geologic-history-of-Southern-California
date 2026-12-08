import Figure from '../Figure.jsx'
import { images } from '../images.js'

export default function Home() {
  return (
    <>
      <p>Content coming soon.</p>
      <Figure img={images.carrizoPlain} eager />
      <Figure img={images.sanGabriel} />
    </>
  )
}
