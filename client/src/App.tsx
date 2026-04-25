import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Navbar from "./components/Navbar";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-vault-dark text-white">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<Shop />} />
              <Route path="/cart" element={<Cart />} />
            </Routes>
          </main>
          <footer className="text-center py-8 mt-12 border-t border-vault-border">
            <p className="font-display text-candy-yellow text-lg">BankaiToys 🧸</p>
            <p className="font-body text-gray-600 text-sm mt-1">Where every toy tells a story</p>
          </footer>
        </div>
      </BrowserRouter>
    </CartProvider>
  );
}
