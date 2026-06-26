import { forwardRef } from 'react'
import './InputField.css'

const InputField = forwardRef(({ label, type = 'text', onChange, onBlur, name }, ref) => {
  return (
    <div className="input-field">
      <label className="input-label">{label}</label>
      <input
        className="input"
        type={type}
        name={name}
        ref={ref}
        onChange={onChange}
        onBlur={onBlur}
      />
    </div>
  )
})


export default InputField