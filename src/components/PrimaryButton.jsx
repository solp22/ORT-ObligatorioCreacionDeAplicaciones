import './PrimaryButton.css'

function PrimaryButton({ children, onClick, type = 'button', variant = 'default' }) {
  return (
    <button className={`primary-btn ${variant}`} onClick={onClick} type={type}>
      {children}
    </button>
  )
}
export default PrimaryButton