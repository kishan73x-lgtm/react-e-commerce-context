import axios from "axios";
import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";

const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true)

  const fetchProducts = async () => {
    try {
      setLoading(true)
      const res = await axios.get("https://fakestoreapi.com/products");
      setProducts(res.data);
      setLoading(false)
    } catch (err) {
      setError("Failed to load products.....");
  
    }finally{
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  if(loading){
    return <h2 style={{textAlign:"center", justifyContent:"center", marginTop:"200px", color:"blue", fontSize:"22px"}}>Loading Products...</h2>
  }

  if(error){
    return <p style={{textAlign:"center", font:"16px", marginTop:"100px"}}>{error}</p>
  }
  return (
    <div className="grid">
      {error && <p>{error}</p>}
      {products.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default ProductList;