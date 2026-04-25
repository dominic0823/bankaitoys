import { Toy } from "../types";
import { useCart } from "../context/CartContext";
import { useState } from "react";

export default function ToyCard({ toy }: { toy: Toy }) {
  const { addToCart, items } = useCart();
  const [added, setAdded] = useState(false);
  const inCart = items.find((i) => i.id === toy.id);

  const handleAdd = () => {
    if (!toy.inStock) return;
    addToCart(toy);
    setAdded(true);
    setTimeout(() => setAdded(false), 1000);
  };

  return (
    <div className="group relative bg-vault-card border border-vault-border rounded-2xl overflow-hidden hover:border-candy-pink/50 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-candy-pink/10 flex flex-col">
      {toy.badge && (
        <span className="absolute top-3 left-3 z-10 bg-candy-yellow text-vault-dark text-xs font-display px-2 py-0.5 rounded-full">
          {toy.badge}
        </span>
      )}
      {!toy.inStock && (
        <span className="absolute top-3 right-3 z-10 bg-gray-600 text-gray-200 text-xs font-body px-2 py-0.5 rounded-full">
          Sold Out
        </span>
      )}

      <div className="h-40 flex items-center justify-center bg-gradient-to-br from-vault-border to-vault-dark text-7xl group-hover:scale-110 transition-transform duration-300">
        {toy.image}
      </div>

      <div className="p-4 flex flex-col flex-1 gap-2">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-white text-sm leading-tight">{toy.name}</h3>
          <span className="font-body font-800 text-candy-yellow text-sm shrink-0">${toy.price}</span>
        </div>

        <p className="font-body text-gray-400 text-xs leading-relaxed flex-1">{toy.description}</p>

        <div className="flex items-center justify-between text-xs text-gray-500 font-body">
          <span className="bg-vault-border px-2 py-0.5 rounded-full">{toy.category}</span>
          <span>⭐ {toy.rating} ({toy.reviews})</span>
        </div>

        <div className="flex gap-1 mt-1">
          {toy.colors.map((c) => (
            <span key={c} className="w-4 h-4 rounded-full border-2 border-vault-border" style={{ background: c }} />
          ))}
        </div>

        <button
          onClick={handleAdd}
          disabled={!toy.inStock}
          className={`mt-2 w-full py-2 rounded-xl font-body font-700 text-sm transition-all duration-200 ${
            !toy.inStock
              ? "bg-gray-700 text-gray-500 cursor-not-allowed"
              : added
              ? "bg-candy-mint text-vault-dark scale-95"
              : inCart
              ? "bg-candy-blue/20 border border-candy-blue text-candy-blue hover:bg-candy-blue hover:text-white"
              : "bg-candy-pink text-white hover:bg-candy-pink/80 hover:scale-105 active:scale-95"
          }`}
        >
          {!toy.inStock ? "Out of Stock" : added ? "✓ Added!" : inCart ? `In Cart (${inCart.quantity})` : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
