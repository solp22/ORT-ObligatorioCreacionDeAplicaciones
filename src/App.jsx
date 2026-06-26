import { createBrowserRouter, RouterProvider, Navigate } from "react-router"
import './App.css'
import Login from './components/Login.jsx'
import Home from './components/Home.jsx'
import Profile from './components/Profile.jsx'
import Checkout from './components/Checkout.jsx'
import NotFound from './components/NotFound.jsx'
import { estaLogueado } from './services/api'

const ProtectedRoute = ({ children }) => {
  if (!estaLogueado()) {
    return <Navigate to="/login" replace />
  }
  return children
}

const router = createBrowserRouter([
  { path: "/", element: <Navigate to="/home" replace /> },
  { path: "/home", element: <Home /> },
  { path: "/login", element: <Login /> },
  { path: "/register", element: <Login /> },
  {
    path: "/profile",
    element: <ProtectedRoute><Profile /></ProtectedRoute>
  },
  {
    path: "/checkout",
    element: <ProtectedRoute><Checkout /></ProtectedRoute>
  },
  { path: "*", element: <NotFound /> }
])

function App() {
  return <RouterProvider router={router} />
}

export default App