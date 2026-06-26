import CheckoutItem from './CheckoutItem.jsx'
import './CheckoutDetail.css'

function CheckoutDetail({ items = [] }) {
  const subtotal = items.reduce((sum, i) => sum + (i.data?.price || 0) * (i.cantidad || 0), 0)
  const delivery = 15
  const total = subtotal + delivery
  const totalItems = items.reduce((sum, i) => sum + (i.cantidad || 0), 0)

  return (
    <div className="checkout-detail">
      <div className="checkout-items">
        {items.map(item => (
          <CheckoutItem
            key={item.productoId}
            id={item.productoId}
            name={item.data?.name}
            price={item.data?.price}
            image={item.data?.image}
            qty={item.cantidad}
          />
        ))}
      </div>

      <div className="checkout-summary">
        <div className="checkout-summary-row">
          <span>Subtotal · {totalItems} {totalItems === 1 ? 'Item' : 'Items'}</span>
          <span>${subtotal}</span>
        </div>
        <div className="checkout-summary-row">
          <span>Delivery Fee</span>
          <span>${delivery}</span>
        </div>
        <div className="checkout-summary-row total">
          <span>Total</span>
          <span>${total}</span>
        </div>
      </div>
    </div>
  )
}

export default CheckoutDetail