import { useState } from 'react'
import { useForm } from 'react-hook-form'
import './Login.css'
import rareLogo from '../assets/rareLogo.png'
import InputField from './InputField.jsx'
import PrimaryButton from './PrimaryButton.jsx'
import { useNavigate, useLocation } from 'react-router'
import { login, register as registerUser } from '../services/auth'

function Login() {
  const navigate = useNavigate()
  const location = useLocation()
  const mode = location.pathname === '/register' ? 'register' : 'login'

  const { register, handleSubmit, formState: { errors }, setError } = useForm()

  const onSubmit = async (data) => {
    try {
      if (mode === 'login') {
        await login({ email: data.email, password: data.password })
      } else {
        await registerUser({ email: data.email, password: data.password, name: data.name })
      }
      navigate('/home')
    } catch (error) {
      setError('root', { message: error.message })
    }
  }

  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-logo">
          <img src={rareLogo} alt="Rare Beauty" />
        </div>

        <div className="login-toggle">
          <button
            className={`toggle-btn ${mode === 'login' ? 'active' : ''}`}
            onClick={() => navigate('/login')}
          >
            Login
          </button>
          <button
            className={`toggle-btn ${mode === 'register' ? 'active' : ''}`}
            onClick={() => navigate('/register')}
          >
            Register
          </button>
        </div>

        <form className="login-fields" onSubmit={handleSubmit(onSubmit)}>
          <div className={`field-wrapper ${mode === 'register' ? 'visible' : ''}`}>
            <InputField
              label="Full Name"
              type="text"
              {...register('name', {
                required: mode === 'register' ? 'Name is required' : false,
              })}
            />
            {errors.name && <p className="field-error">{errors.name.message}</p>}
          </div>

          <div>
            <InputField
              label="Email Address"
              type="email"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: 'Email inválido'
                }
              })}
            />
            {errors.email && <p className="field-error">{errors.email.message}</p>}
          </div>

          <div>
            <InputField
              label="Password"
              type="password"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 6,
                  message: 'Must be at least 6 characters'
                }
              })}
            />
            {errors.password && <p className="field-error">{errors.password.message}</p>}
          </div>

          {errors.root && <p className="field-error">{errors.root.message}</p>}

          <PrimaryButton type="submit">
            {mode === 'login' ? 'Login' : 'Register'}
          </PrimaryButton>
        </form>

      </div>
    </div>
  )
}

export default Login