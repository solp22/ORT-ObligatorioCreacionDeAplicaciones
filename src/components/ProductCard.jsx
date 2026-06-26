import './ProductCard.css'

function ProductCard({ id, image, name, description, price, addToCart }) {
  return (
    <div className="card">
      <button className="card-buy" onClick={() => addToCart({ id, image, name, description, price })}>
        Buy
      </button>      
      <img src={image} alt={name} />
      <div className="card-info">
        <div className="card-text">
          <h3 className="card-name">{name}</h3>
          <p className="card-description">{description}</p>
        </div>
        <span className="card-price">${price}</span>
      </div>
    </div>
  )
}

export default ProductCard