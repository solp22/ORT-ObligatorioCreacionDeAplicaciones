import './Hero.css'
import Nav from './Nav.jsx'
import selena from '../assets/selenaHome.avif'
import rareSelena from '../assets/rareBySelena.png'

function Hero() {
  return (
    <section className="hero">
      <img src={selena} alt="Selena" className="Selena"/>
      <img src={rareSelena} alt="Rare Beauty" className="RareBeauty"/>
    </section>
  )
}

export default Hero