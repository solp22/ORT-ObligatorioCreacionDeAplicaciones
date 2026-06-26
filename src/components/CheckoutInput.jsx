import { forwardRef } from 'react'
import './CheckoutInput.css'

const CheckoutInput = forwardRef(({ placeholder, type = 'text', onChange, onBlur, name, onKeyDown, maxLength }, ref) => {
  return (
    <input
      className="checkout-input"
      type={type}
      placeholder={placeholder}
      name={name}
      ref={ref}
      onChange={onChange}
      onBlur={onBlur}
      onKeyDown={onKeyDown}
      maxLength={maxLength}
    />
  )
})

export default CheckoutInput