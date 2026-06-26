import { useForm } from "react-hook-form";
import { useState } from 'react'
import { useNavigate } from "react-router";
import CheckoutInput from "./CheckoutInput.jsx";
import CheckoutSection from "./CheckoutSection.jsx";
import PrimaryButton from "./PrimaryButton.jsx";
import rareBeautyWhite from "../assets/rareBeautyWhite.png";
import "./CheckoutForm.css";
import { createCompra } from "../services/compras";
import { getCarritoLocal, deleteCarrito } from "../services/carrito";

function CheckoutForm() {
  const navigate = useNavigate();
  const [success, setSuccess] = useState(false)
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = async (data) => {
    const items = getCarritoLocal()
    const total = items.reduce((sum, i) => sum + (i.data?.price || 0) * (i.cantidad || 0), 0) + 15

    try {
      await createCompra({
        items,
        total,
        datosCheckout: {
          nombre: `${data.firstName} ${data.lastName}`,
          email: data.email,
          direccion: `${data.address}, ${data.city}, ${data.state}`,
        },
        data: {
          telefono: data.phone,
        }
      })

      await deleteCarrito()
      setSuccess(true)
    } catch (error) {
      console.error(error.message)
    }
  };

  const numericKeyDown = (e) => {
    if (!/[0-9]/.test(e.key) && e.key !== 'Backspace' && e.key !== 'Tab') {
      e.preventDefault()
    }
  }

  return (
    <>
      {success && (
        <div className="success-overlay">
          <div className="success-popup">
            <h2>Payment Successful!</h2>
            <PrimaryButton onClick={() => navigate('/home')}>Back to Home</PrimaryButton>
          </div>
        </div>
      )}

      <form className="checkout-form" onSubmit={handleSubmit(onSubmit)}>
        <img
          src={rareBeautyWhite}
          alt="Rare Beauty"
          className="checkout-logo"
          onClick={() => navigate("/home")}
          style={{ cursor: "pointer" }}
        />

        <CheckoutSection title="Contact">
          <div className="checkout-row">
            <div>
              <CheckoutInput placeholder="First Name" {...register("firstName", { required: "First name is required" })} />
              {errors.firstName && <p className="checkout-error">{errors.firstName.message}</p>}
            </div>
            <div>
              <CheckoutInput placeholder="Last Name" {...register("lastName", { required: "Last name is required" })} />
              {errors.lastName && <p className="checkout-error">{errors.lastName.message}</p>}
            </div>
          </div>
          <div className="checkout-row">
            <div>
              <CheckoutInput placeholder="Email Address" type="email" {...register("email", {
                required: "Email is required",
                pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: "Invalid email" }
              })} />
              {errors.email && <p className="checkout-error">{errors.email.message}</p>}
            </div>
            <div>
              <CheckoutInput placeholder="Phone Number" type="tel" onKeyDown={numericKeyDown} {...register('phone', {
                required: 'Phone number is required',
                pattern: { value: /^[0-9]{7,15}$/, message: 'Invalid phone number' }
              })} />
              {errors.phone && <p className="checkout-error">{errors.phone.message}</p>}
            </div>
          </div>
        </CheckoutSection>

        <CheckoutSection title="Delivery">
          <div>
            <CheckoutInput placeholder="Address" {...register("address", { required: "Address is required" })} />
            {errors.address && <p className="checkout-error">{errors.address.message}</p>}
          </div>
          <div className="checkout-row">
            <div>
              <CheckoutInput placeholder="City" {...register("city", { required: "City is required" })} />
              {errors.city && <p className="checkout-error">{errors.city.message}</p>}
            </div>
            <div>
              <CheckoutInput placeholder="State" {...register("state", { required: "State is required" })} />
              {errors.state && <p className="checkout-error">{errors.state.message}</p>}
            </div>
          </div>
        </CheckoutSection>

        <CheckoutSection title="Payment">
          <div>
            <CheckoutInput placeholder="Card Number" type="tel" maxLength={16} onKeyDown={numericKeyDown} {...register('cardNumber', {
              required: 'Card number is required',
              pattern: { value: /^[0-9]{16}$/, message: 'Must be 16 digits' }
            })} />
            {errors.cardNumber && <p className="checkout-error">{errors.cardNumber.message}</p>}
          </div>
          <div className="checkout-row">
            <div>
              <CheckoutInput placeholder="MM/YY" maxLength={5} {...register("expiration", {
                required: "Expiration date is required",
                pattern: { value: /^(0[1-9]|1[0-2])\/([0-9]{2})$/, message: "Format: MM/YY" }
              })} />
              {errors.expiration && <p className="checkout-error">{errors.expiration.message}</p>}
            </div>
            <div>
              <CheckoutInput placeholder="Security Code" type="tel" maxLength={4} onKeyDown={numericKeyDown} {...register('cvv', {
                required: 'Security code is required',
                pattern: { value: /^[0-9]{3,4}$/, message: 'Must be 3 or 4 digits' }
              })} />
              {errors.cvv && <p className="checkout-error">{errors.cvv.message}</p>}
            </div>
          </div>
        </CheckoutSection>

        <PrimaryButton variant="dark" type="submit">Pay Now</PrimaryButton>
      </form>
    </>
  );
}

export default CheckoutForm;