import { useState } from 'react'
import './Order.css'

function Order({ id, date, items, status }) {
  const [open, setOpen] = useState(false)
  const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)

  return (
    <div className="order">
      <div className="order-header" onClick={() => setOpen(!open)}>
        <div className={`order-arrow ${open ? 'open' : ''}`}></div>
        <div className="order-info">
          <div className="order-top">
            <p className="order-id">Order #{id}</p>
            <p className="order-date">{date}</p>
          </div>
          <p className="order-summary">{totalItems} {totalItems === 1 ? 'Item' : 'Items'} · ${total}</p>
        </div>
        <span className={`order-status ${status.toLowerCase()}`}>{status}</span>
      </div>

      {open && (
        <div className={`order-detail ${open ? 'open' : ''}`}>
          {items.map((item, i) => (
            <div className="order-item">
              <img src={item.image} alt={item.name} />
              <div className="order-item-info">
                <div>
                  <p className="order-item-name">{item.qty} x {item.name}</p>
                  <p className="order-item-desc">{item.description}</p>
                </div>
                <p className="order-item-price">${item.price * item.qty}</p>
              </div>
            </div>
          ))}
          <div className="order-total">
            <span>Total</span>
            <span>${total}</span>
          </div>
        </div>
      )}
    </div>
  )
}

export default Order