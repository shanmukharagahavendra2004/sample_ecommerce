import { useEffect, useState } from "react";
import API from "../api";

export default function Cart() {
  const [cart, setCart] = useState({ items: [], total: 0 });

  const loadCart = () => {
    API.get("/cart").then(res => setCart(res.data)).catch(console.error);
  };

  useEffect(() => { loadCart(); }, []);

  const removeItem = async (id) => {
    await API.delete(`/cart/${id}`);
    loadCart();
  };

  const updateQty = async (id, qty) => {
    await API.patch(`/cart/${id}`, { qty });
    loadCart();
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Your Cart</h2>
      {cart.items.length === 0 ? (
        <p>No items in cart.</p>
      ) : (
        <div className="space-y-4">
          {cart.items.map(item => (
            <div key={item._id} className="flex justify-between items-center border-b pb-2">
              <span>{item.product.name}</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => updateQty(item._id, Math.max(1, item.qty - 1))}
                  className="px-2 bg-gray-200 rounded"
                >-</button>
                <span>{item.qty}</span>
                <button
                  onClick={() => updateQty(item._id, item.qty + 1)}
                  className="px-2 bg-gray-200 rounded"
                >+</button>
                <button
                  onClick={() => removeItem(item._id)}
                  className="text-red-600 hover:underline"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
          <div className="text-right font-bold text-lg">Total: ₹{cart.total}</div>
        </div>
      )}
    </div>
  );
}
