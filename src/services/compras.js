import { apiFetch } from './api'

export const getCompras = async () => {
  const respuesta = await apiFetch('/api/compras')
  return respuesta.items || []
}

export const createCompra = async ({ items, total, datosCheckout, data }) => {
  return await apiFetch('/api/compras', {
    method: 'POST',
    body: JSON.stringify({ items, total, datosCheckout, data }),
  })
}