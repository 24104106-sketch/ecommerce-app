import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const { cartItems, removeFromCart, totalPrice } = useCart();

  console.log("Cart Items:", cartItems);

  return (
    <div className="container mt-4">
      <h2>Shopping Cart</h2>

      <p>Items Count: {cartItems.length}</p>

      {cartItems.length === 0 ? (
        <div className="alert alert-warning">
          Your cart is empty
        </div>
      ) : (
        <>
          {cartItems.map((item, index) => (
            <div
              key={index}
              className="card mb-3"
            >
              <div className="card-body">
                <h5>{item.name}</h5>

                <p>{item.description}</p>

                <h6>₹{item.price}</h6>

                <button
                  className="btn btn-danger"
                  onClick={() =>
                    removeFromCart(item._id)
                  }
                >
                  Remove
                </button>
              </div>
            </div>
          ))}

          <h4>Total: ₹{totalPrice}</h4>

          <Link
            to="/checkout"
            className="btn btn-success"
          >
            Proceed To Checkout
          </Link>
        </>
      )}
    </div>
  );
}

export default Cart;