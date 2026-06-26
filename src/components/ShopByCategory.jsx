import { useState, useEffect } from 'react'
import './ShopByCategory.css'
import ProductCard from './ProductCard.jsx'
import ShopAllButton from './ShopAllButton.jsx'
import { getProductos } from '../services/productos'

const categories = ["Face", "Body", "Eye", "Lip"]

function ShopByCategory({ selected, setSelected, addToCart }) {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const items = await getProductos()
        setProducts(items)
      } catch (error) {
        console.error(error.message)
      }
    }
    cargarProductos()
  }, [])

  const filtered = products.filter(p => p.data.category === selected)

  return (
    <section className="shop-category" id="shop-category">
      <h2 className="shop-category-title">Shop By Category</h2>
      <div className="shop-category-buttons">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`category-btn ${selected === cat ? 'active' : ''}`}
            onClick={() => setSelected(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="shop-category-grid">
        {filtered.map((product) => (
          <ProductCard key={product.id} {...product.data} id={product.id} addToCart={addToCart} />
        ))}
      </div>

      <div className="shop-category-footer">
        <ShopAllButton />
      </div>
    </section>
  )
}

export default ShopByCategory