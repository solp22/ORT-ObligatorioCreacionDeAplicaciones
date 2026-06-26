import './Footer.css'
import rareR from '../assets/rareR.png'

function Footer() {
  return (
    <footer className="footer">
      <img src={rareR} alt="Rare Beauty" className="footer-logo" />
      <div className="footer-grid">
        <div className="footer-col">
          <h4>SHOP</h4>
          <a href="#">Face</a>
          <a href="#">Eye</a>
          <a href="#">Lip</a>
          <a href="#">Body</a>
        </div>
        <div className="footer-col">
          <h4>CLIENTS</h4>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Accesibility</a>
          <a href="#">FAQ</a>
        </div>
        <div></div>
        <div className="footer-col">
          <h4>SOCIAL</h4>
          <a href="#">Instagram</a>
          <a href="#">Tiktok</a>
          <a href="#">Twitter</a>
          <a href="#">Facebook</a>
        </div>
        <div className="footer-col">
          <h4>CONTACT</h4>
          <a href="#">hello@rarebeauty.com</a>
        </div>
      </div>
    </footer>
  )
}

export default Footer