import { useState, useEffect } from 'react'
import './Checkout.css'
import CheckoutForm from './CheckoutForm.jsx'
import CheckoutDetail from './CheckoutDetail.jsx'
import { getCarritoLocal } from '../services/carrito'

function Checkout() {
  const [items, setItems] = useState([])

  useEffect(() => {
    setItems(getCarritoLocal())
  }, [])

  return (
    <div className="checkout">
      <div className="checkout-left">
        <CheckoutForm />
      </div>
      <div className="checkout-right">
        <CheckoutDetail items={items} />
      </div>
    </div>
  )
}

export default Checkout