import './CartItem.css'

function CartItem({ id, image, name, description, price, qty, onRemove, onChangeQty }) {
  return (
    <div className="cart-item">
      <button className="cart-remove" onClick={() => onRemove(id)}>✕</button>
      <img src={image} alt={name} />
      <div className="cart-item-info">
        <p className="cart-item-name">{name}</p>
        <p className="cart-item-desc">{description}</p>
        <div className="cart-item-qty">
          <button onClick={() => onChangeQty(id, -1)}>-</button>
          <span>{qty}</span>
          <button onClick={() => onChangeQty(id, +1)}>+</button>
        </div>
      </div>
      <p className="cart-item-price">${price * qty}</p>
    </div>
  )
}

export default CartItem