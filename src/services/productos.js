import { apiFetch } from './api'

export const getProductos = async () => {
  const respuesta = await apiFetch('/api/productos')
  return respuesta.items || []
}

export const getProductoById = async (id) => {
  const respuesta = await apiFetch(`/api/productos/${id}`)
  return respuesta
}

export const createProducto = async (producto) => {
  return await apiFetch('/api/productos', {
    method: 'POST',
    body: JSON.stringify(producto),
  })
}

export const updateProducto = async (id, data) => {
  return await apiFetch(`/api/productos/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export const deleteProducto = async (id) => {
  return await apiFetch(`/api/productos/${id}`, { method: 'DELETE' })
}