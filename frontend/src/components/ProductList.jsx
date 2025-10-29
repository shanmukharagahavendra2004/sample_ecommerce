import { useEffect, useState } from "react";
import API from "../api";

export default function ProductList() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products").then(res => setProducts(res.data)).catch(console.error);
  }, []);

  const addToCart = async (id) => {
    await API.post("/cart", { productId: id });
    alert("Added to cart!");
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 p-6">
      {products.map(p => (
        <div key={p._id} className="border rounded-2xl p-4 shadow hover:shadow-lg transition">
          <h2 className="font-semibold text-lg">{p.name}</h2>
          <p className="text-gray-500 mb-2">₹{p.price}</p>
          <button
            onClick={() => addToCart(p._id)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
