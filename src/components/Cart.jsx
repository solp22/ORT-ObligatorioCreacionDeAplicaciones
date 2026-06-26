import './Cart.css'
import PrimaryButton from './PrimaryButton.jsx'
import CartItem from './CartItem.jsx'
import { useNavigate } from 'react-router'

function Cart({ open, onClose, items = [], onRemove, onChangeQty }) {
  const subtotal = items.reduce((sum, i) => sum + (i.data?.price || 0) * (i.cantidad || 0), 0)
  const navigate = useNavigate()

  return (
    <div className={`cart ${open ? 'open' : ''}`}>
      <div className="cart-header">
        <button className="cart-back" onClick={onClose}></button>
        <h2 className="cart-title">Your Cart</h2>
      </div>

      <div className="cart-items">
        {items.length === 0 && (
          <p className="cart-empty">Your cart is empty</p>
        )}
        {items.map(item => (
          <CartItem
            key={item.productoId}
            id={item.productoId}
            name={item.data?.name}
            price={item.data?.price}
            image={item.data?.image}
            qty={item.cantidad}
            onRemove={onRemove}
            onChangeQty={onChangeQty}
          />
        ))}
      </div>

      <div className="cart-footer">
        <div className="cart-subtotal">
          <span>Subtotal</span>
          <span id='price'>${subtotal}</span>
        </div>
        <PrimaryButton onClick={() => navigate('/checkout')}>Checkout</PrimaryButton>
      </div>
    </div>
  )
}

export default Cart