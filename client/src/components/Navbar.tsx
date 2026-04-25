import { Link, useLocation } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function Navbar() {
  const { count } = useCart();
  const location = useLocation();

  return (
    <nav className="sticky top-0 z-50 bg-vault-dark border-b-2 border-candy-pink/30 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <span className="text-3xl animate-float inline-block">🧸</span>
          <span className="font-display text-2xl text-candy-yellow">BankaiToys</span>
        </Link>

        <div className="flex items-center gap-6">
          <Link
            to="/"
            className={`font-body font-700 text-sm transition-colors ${location.pathname === "/" ? "text-candy-pink" : "text-gray-300 hover:text-candy-yellow"}`}
          >
            Shop
          </Link>
          <Link
            to="/cart"
            className="relative inline-flex items-center gap-2 bg-candy-pink hover:bg-candy-pink/80 text-white font-body font-800 text-sm px-4 py-2 rounded-full transition-all hover:scale-105 active:scale-95"
          >
            🛒 Cart
            {count > 0 && (
              <span className="absolute -top-2 -right-2 w-5 h-5 bg-candy-yellow text-vault-dark text-xs font-display rounded-full flex items-center justify-center animate-bounce-slow">
                {count}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
