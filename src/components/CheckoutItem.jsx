import './CheckoutItem.css'

function CheckoutItem({ image, name, description, price, qty }) {
  return (
    <div className="checkout-item">
      <div className="checkout-item-img-wrap">
        <img src={image} alt={name} />
        <span className="checkout-item-qty">{qty}</span>
      </div>
      <div className="checkout-item-info">
        <p className="checkout-item-name">{name}</p>
        <p className="checkout-item-desc">{description}</p>
      </div>
      <p className="checkout-item-price">${price * qty}</p>
    </div>
  )
}

export default CheckoutItem