import { BrowserRouter, Routes, Route, Link } from "react-router-dom";


// import "./App.css";
import "./App.css";
import Home from "./pages/Home";
import ProductDetails from "./componants/ProductDetails";
import Cart from "./componants/Cart";
import { useCart } from "./context/CartContext";

function App() {
  const {cart} = useCart();

  return (
    <BrowserRouter>
      <nav className="nav">
        <Link to="/">Home</Link>
        <h1 className="title">SHOPSY</h1>
        <Link to="/cart">Cart<span>🛒{cart.length}</span></Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/product/:id" element={<ProductDetails/>} />
        <Route path="/cart" element={<Cart/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;