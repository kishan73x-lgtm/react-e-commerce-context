import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
// import { useCart } from "../context/CartContext";

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();

  return (
    <div className="card">
      <img src={product.image} alt={product.title} />
      <h3>{product.title.slice(0, 25)}</h3>
      <p>₹ {product.price}</p>

      <div className="btns">
        <Link to={`/product/${product.id}`}>
          <button className="btn-view">View</button>
        </Link>
        <button className="btn-cart" onClick={() => addToCart(product)}>
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;