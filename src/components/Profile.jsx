import { useState, useEffect } from "react";
import ProfileInfo from "./ProfileInfo";
import Order from "./Order";
import "./Profile.css";
import { getCompras } from "../services/compras";

function Profile() {
  const [compras, setCompras] = useState([])


useEffect(() => {
    const cargarCompras = async () => {
      try {
        const items = await getCompras()
        setCompras(items)
      } catch (error) {
        console.error(error.message)
      }
    }
    cargarCompras()
  }, [])

  return (
    <>
      <ProfileInfo />
      <h2 className="profile-history-title">Purchase History</h2>
      {compras.length === 0 && (
        <p className="profile-empty">No orders yet</p>
      )}
      {compras.map((compra) => (
        <Order
          key={compra.id}
          id={compra.id.slice(-5).toUpperCase()}
          date={new Date(compra.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          status={compra.data?.status || 'Processing'}
          items={compra.items.map(i => ({
            image: i.data?.image || '',
            name: i.data?.name || '',
            description: i.data?.description || '',
            price: i.data?.price || 0,
            qty: i.cantidad,
          }))}
        />
      ))}
    </>
  );
}

export default Profile;