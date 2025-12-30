import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cart, removeFromCart } = useCart();

  return (
    <div className="cart">
      <h2>Cart Items</h2>

      {cart.length === 0 && <p>No items in cart</p>}

      {cart.map(item => (
        <div key={item.id} className="cart-item"  >
          <img src={item.image} alt={item.title} />
          <h4>{item.title}</h4>
          <button onClick={() => removeFromCart(item.id)}>
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;