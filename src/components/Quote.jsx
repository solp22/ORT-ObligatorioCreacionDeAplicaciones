import './Quote.css'
import quoteImg from '../assets/quote.png'
import selenaImg from '../assets/selenaQuote.jpg'

function Quote() {
  return (
    <section className="quote">
      <div className="quote-left">
        <img src={quoteImg} alt="Quote" />
      </div>
      <div className="quote-right">
        <img src={selenaImg} alt="Selena Gomez" />
      </div>
    </section>
  )
}

export default Quote