import { useState, useEffect } from 'react'
import Nav from './Nav.jsx'
import Hero from './Hero.jsx'
import Bestsellers from './Bestsellers.jsx'
import Quote from './Quote.jsx'
import ShopByCategory from './ShopByCategory.jsx'
import FindUs from './FindUs.jsx'
import Footer from './Footer.jsx'
import Cart from './Cart.jsx'
import './Home.css'
import { estaLogueado } from '../services/api'
import { getCarrito, saveCarrito } from '../services/carrito'
import { useNavigate } from 'react-router'

function Home() {
  const navigate = useNavigate()
  const [selectedCategory, setSelectedCategory] = useState("Face")
  const [cartOpen, setCartOpen] = useState(false)
  const [cartItems, setCartItems] = useState([])

  useEffect(() => {
    const cargarCarrito = async () => {
      try {
        const items = await getCarrito()
        setCartItems(items)
      } catch (error) {
        console.error(error.message)
      }
    }
    cargarCarrito()
  }, [])

  const guardarCarrito = async (items) => {
    try {
      await saveCarrito(items)
      setCartItems(items)
    } catch (error) {
      console.error(error.message)
    }
  }

  const addToCart = (product) => {
    if (!estaLogueado()) {
      navigate('/login')
      return
    }
    console.log(product)

    const existing = cartItems.find(i => i.productoId === product.id)
    let nuevosItems

    if (existing) {
      nuevosItems = cartItems.map(i =>
        i.productoId === product.id ? { ...i, cantidad: i.cantidad + 1 } : i
      )
    } else {
      nuevosItems = [...cartItems, {
        productoId: product.id,
        cantidad: 1,
        data: {
          name: product.name,
          price: product.price,
          image: product.image,
          description: product.description
        }
      }]
    }

    guardarCarrito(nuevosItems)
    setCartOpen(true)
  }

  const removeFromCart = (productoId) => {
    const nuevosItems = cartItems.filter(i => i.productoId !== productoId)
    guardarCarrito(nuevosItems)
  }

  const changeQty = (productoId, delta) => {
    const nuevosItems = cartItems
      .map(i => i.productoId === productoId ? { ...i, cantidad: i.cantidad + delta } : i)
      .filter(i => i.cantidad > 0)
    guardarCarrito(nuevosItems)
  }

  return (
    <>
      <Nav
        onCategorySelect={setSelectedCategory}
        onCartClick={() => setCartOpen(true)}
        cartItems={cartItems}
      />

      <div
        onClick={() => setCartOpen(false)}
        style={{
          position: 'fixed', inset: 0,
          backgroundColor: 'rgba(255,255,255,0.6)',
          zIndex: 20,
          opacity: cartOpen ? 1 : 0,
          pointerEvents: cartOpen ? 'auto' : 'none',
          transition: 'opacity 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
        }}
      />

      <Cart
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onRemove={removeFromCart}
        onChangeQty={changeQty}
      />

      <Hero />
      <Bestsellers addToCart={addToCart} />
      <Quote />
      <ShopByCategory
        selected={selectedCategory}
        setSelected={setSelectedCategory}
        addToCart={addToCart}
      />
      <FindUs />
      <Footer />
    </>
  )
}

export default Home