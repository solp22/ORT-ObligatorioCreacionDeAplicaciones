import { apiFetch, saveToken } from './api'

export const login = async ({ email, password }) => {
  const respuesta = await apiFetch('/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  })
  saveToken(respuesta.token)
  return respuesta
}

export const register = async ({ email, password, name }) => {
  const respuesta = await apiFetch('/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      email,
      password,
      data: { nombre: name },
    }),
  })
  saveToken(respuesta.token)
  return respuesta
}

export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('carrito')
}