import { apiFetch } from './api'

export const getCarrito = async () => {
  const respuesta = await apiFetch('/api/carrito')
  const items = respuesta.items || []
  localStorage.setItem('carrito', JSON.stringify(items))
  return items
}

export const saveCarrito = async (items) => {
  await apiFetch('/api/carrito', {
    method: 'PUT',
    body: JSON.stringify({ items }),
  })
  localStorage.setItem('carrito', JSON.stringify(items))
}

export const deleteCarrito = async () => {
  await apiFetch('/api/carrito', { method: 'DELETE' })
  localStorage.removeItem('carrito')
}

export const getCarritoLocal = () => {
  const carrito = localStorage.getItem('carrito')
  return carrito ? JSON.parse(carrito) : []
}