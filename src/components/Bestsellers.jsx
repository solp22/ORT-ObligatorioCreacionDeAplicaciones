import { useState, useEffect } from 'react'
import './Bestsellers.css'
import ProductCard from './ProductCard.jsx'
import ShopAllButton from './ShopAllButton.jsx'
import { getProductos } from '../services/productos'

function Bestsellers({ addToCart }) {
  const [products, setProducts] = useState([])

  useEffect(() => {
    const cargarProductos = async () => {
      try {
        const items = await getProductos()

        const categories = ["Face", "Body", "Eye", "Lip"]
        const oneByCategory = categories
          .map(cat => items.find(p => p.data.category === cat))
          .filter(Boolean)

        setProducts(oneByCategory)
      } catch (error) {
        console.error(error.message)
      }
    }

    cargarProductos()
  }, [])

  return (
    <section className="bestsellers">
      <h2 className="bestsellers-title">Our bestsellers</h2>
      <div className="bestsellers-grid">
        {products.map((product) => (
          <ProductCard key={product.id} {...product.data} id={product.id} addToCart={addToCart} />
        ))}
      </div>
      <div className="bestsellers-footer">
        <ShopAllButton />
      </div>
    </section>
  )
}

export default Bestsellers