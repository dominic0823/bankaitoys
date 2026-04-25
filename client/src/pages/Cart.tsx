import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";
import { placeOrder } from "../hooks/useApi";
import { useState } from "react";

export default function Cart() {
  const { items, removeFromCart, updateQty, total, clearCart } = useCart();
  const [ordering, setOrdering] = useState(false);
  const [success, setSuccess] = useState("");

  const handleCheckout = async () => {
    setOrdering(true);
    try {
      const res = await placeOrder(items, total);
      setSuccess(res.order.id);
      clearCart();
    } catch {
      alert("Order failed. Please try again.");
    } finally {
      setOrdering(false);
    }
  };

  if (success) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-4 animate-bounce">🎉</div>
        <h2 className="font-display text-3xl text-candy-yellow mb-2">Order Placed!</h2>
        <p className="font-body text-gray-400 mb-1">Your toys are on their way!</p>
        <p className="font-body text-sm text-gray-500 mb-8">Order ID: <span className="text-candy-mint">{success}</span></p>
        <Link to="/" className="inline-block bg-candy-pink text-white font-body font-700 px-6 py-3 rounded-full hover:scale-105 transition-transform">
          Shop More Toys 🧸
        </Link>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-md mx-auto px-4 py-20 text-center">
        <div className="text-7xl mb-4">🛒</div>
        <h2 className="font-display text-3xl text-white mb-2">Cart is Empty</h2>
        <p className="font-body text-gray-400 mb-8">Add some toys to get started!</p>
        <Link to="/" className="inline-block bg-candy-pink text-white font-body font-700 px-6 py-3 rounded-full hover:scale-105 transition-transform">
          Explore Toys ✨
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="font-display text-4xl text-white mb-8">Your Cart 🛒</h1>

      <div className="space-y-3 mb-8">
        {items.map((item) => (
          <div key={item.id} className="bg-vault-card border border-vault-border rounded-2xl p-4 flex items-center gap-4">
            <div className="text-4xl w-14 h-14 flex items-center justify-center bg-vault-dark rounded-xl shrink-0">
              {item.image}
            </div>

            <div className="flex-1 min-w-0">
              <p className="font-display text-white text-sm truncate">{item.name}</p>
              <p className="font-body text-candy-yellow font-700 text-sm">${(item.price * item.quantity).toFixed(2)}</p>
              <p className="font-body text-gray-500 text-xs">${item.price} each</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-7 h-7 rounded-full bg-vault-border text-white font-body hover:bg-candy-pink transition-colors">−</button>
              <span className="font-display text-white w-5 text-center">{item.quantity}</span>
              <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-7 h-7 rounded-full bg-vault-border text-white font-body hover:bg-candy-mint transition-colors">+</button>
              <button onClick={() => removeFromCart(item.id)} className="w-7 h-7 rounded-full bg-red-900/40 text-red-400 font-body hover:bg-red-600/50 transition-colors ml-1">×</button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-vault-card border border-candy-pink/30 rounded-2xl p-6">
        <div className="flex justify-between items-center mb-4">
          <span className="font-body text-gray-300 text-lg">Total</span>
          <span className="font-display text-candy-yellow text-2xl">${total.toFixed(2)}</span>
        </div>
        <button
          onClick={handleCheckout}
          disabled={ordering}
          className="w-full py-3 bg-candy-pink hover:bg-candy-pink/80 disabled:opacity-50 text-white font-body font-700 rounded-xl transition-all hover:scale-105 active:scale-95 text-lg"
        >
          {ordering ? "Placing Order..." : "Checkout 🎁"}
        </button>
        <Link to="/" className="block text-center mt-3 text-gray-500 font-body text-sm hover:text-candy-pink transition-colors">
          ← Continue Shopping
        </Link>
      </div>
    </div>
  );
}
