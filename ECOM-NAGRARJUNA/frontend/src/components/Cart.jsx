import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

export default function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  // Fetch cart items
  const fetchCart = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:5000/api/cart");
      const data = await res.json();
      console.log("Cart data:", data);

      // Ensure cartItems is always an array
      if (Array.isArray(data)) {
        setCartItems(data);
      } else if (Array.isArray(data.cartItems)) {
        setCartItems(data.cartItems);
      } else {
        setCartItems([]);
      }
    } catch (err) {
      console.error("Error fetching cart:", err);
      setCartItems([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  // Handle quantity change
  const handleQuantityChange = async (id, quantity) => {
    if (quantity < 1) return;
    try {
      await fetch(`http://localhost:5000/api/cart/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ quantity }),
      });
      fetchCart(); // Refresh cart after update
    } catch (err) {
      console.error(err);
    }
  };

  // Handle remove item
  const handleRemove = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/cart/${id}`, {
        method: "DELETE",
      });
      alert("Product removed successfully");
      fetchCart(); // Refresh cart after removal
    } catch (err) {
      console.error(err);
    }
  };

  // Calculate total price safely
  const totalPrice = Array.isArray(cartItems)
    ? cartItems.reduce(
        (sum, item) => sum + (item?.product?.price || 0) * (item?.quantity || 0),
        0
      )
    : 0;

  return (
    <div className="cart-container">
      <h2>Your Cart</h2>

      {loading ? (
        <p>Loading cart...</p>
      ) : cartItems.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <div>
          <ul className="cart-list">
            {cartItems.map((item) => (
              <li className="cart-item" key={item._id}>
                <div className="item-info">
                  <strong>{item.product?.name || "Unknown Product"}</strong>
                  <p>Rs. {item.product?.price || 0}</p>
                  <p>{item.product?.category || "N/A"}</p>
                </div>

                <div className="item-actions">
                  <input
                    type="number"
                    value={item.quantity}
                    min="1"
                    onChange={(e) =>
                      handleQuantityChange(item._id, parseInt(e.target.value))
                    }
                  />
                  <button onClick={() => handleRemove(item._id)}>Remove</button>
                </div>
              </li>
            ))}
          </ul>

          <h3>Total: Rs. {totalPrice}</h3>
        </div>
      )}
    </div>
  );
}
