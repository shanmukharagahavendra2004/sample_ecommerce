import { useState } from "react";
import API from "../api";

export default function Checkout() {
  const [form, setForm] = useState({ name: "", email: "" });
  const [receipt, setReceipt] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await API.post("/checkout", { customer: form });
    setReceipt(res.data);
  };

  if (receipt) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-2xl font-bold mb-2">Checkout Successful 🎉</h2>
        <p>Total: ₹{receipt.total}</p>
        <p>Time: {new Date(receipt.timestamp).toLocaleString()}</p>
        <button
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
          onClick={() => setReceipt(null)}
        >
          Back to Shop
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-semibold mb-4">Checkout</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full border p-2 rounded"
          placeholder="Name"
          value={form.name}
          onChange={e => setForm({ ...form, name: e.target.value })}
          required
        />
        <input
          className="w-full border p-2 rounded"
          placeholder="Email"
          type="email"
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
          required
        />
        <button
          type="submit"
          className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
        >
          Confirm Checkout
        </button>
      </form>
    </div>
  );
}
