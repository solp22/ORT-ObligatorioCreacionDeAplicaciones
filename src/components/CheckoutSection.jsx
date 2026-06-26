import './CheckoutSection.css'

function CheckoutSection({ title, children }) {
  return (
    <div className="checkout-section">
      <h3 className="checkout-section-title">{title}</h3>
      <div className="checkout-section-fields">
        {children}
      </div>
    </div>
  )
}

export default CheckoutSection