import { useState } from "react";
import { useCart } from "../context/CartContext";
import API from "../services/api";

function Checkout() {
  const { cartItems, totalPrice, clearCart } = useCart();
  const [loading, setLoading] = useState(false);

  const placeOrder = async () => {
    if (loading) return;

    setLoading(true);

    try {
      await API.post("/orders", {
        userId: "demo-user",
        products: cartItems,
        totalAmount: totalPrice,
      });

      alert("Order Placed Successfully");

      clearCart();
    } catch (error) {
      console.log(error);
      alert("Order Failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <h2>Checkout</h2>

        <h4>Total Amount: ₹{totalPrice}</h4>

        <button
          className="btn btn-success mt-3"
          onClick={placeOrder}
          disabled={loading}
        >
          {loading ? "Processing..." : "Place Order"}
        </button>
      </div>
    </div>
  );
}

export default Checkout;