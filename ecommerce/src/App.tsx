import { useState } from "react";
import type { CartItem, Page, Product } from "./types";
import Header from "./components/Header";
import HomePage from "./pages/HomePage";
import CartPage from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import SuccessPage from "./pages/SuccessPage";

export default function App() {
  const [page, setPage] = useState<Page>("home");
  const [cart, setCart] = useState<CartItem[]>([]);
  const [search, setSearch] = useState("");

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id);
      if (exists) return prev.map((i) => i.id === product.id ? { ...i, qty: i.qty + 1 } : i);
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const removeFromCart = (id: number) =>
    setCart((prev) => prev.filter((i) => i.id !== id));

  const updateQty = (id: number, qty: number) => {
    if (qty <= 0) removeFromCart(id);
    else setCart((prev) => prev.map((i) => (i.id === id ? { ...i, qty } : i)));
  };

  const buyNow = (product: Product) => {
    addToCart(product);
    setPage("checkout");
  };

  const handleLogoClick = () => {
    setPage("home");
    setSearch("");
  };

  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <Header
        cartCount={cartCount}
        onCartClick={() => setPage("cart")}
        onLogoClick={handleLogoClick}
        search={search}
        onSearchChange={setSearch}
      />

      {page === "home" && (
        <HomePage onAddToCart={addToCart} onBuyNow={buyNow} search={search} onSearchChange={setSearch} />
      )}
      {page === "cart" && (
        <CartPage cart={cart} onRemove={removeFromCart} onUpdateQty={updateQty} onCheckout={() => setPage("checkout")} onBackToShop={() => setPage("home")} />
      )}
      {page === "checkout" && (
        <CheckoutPage cart={cart} onBackToCart={() => setPage("cart")} onPlaceOrder={() => { setCart([]); setPage("success"); }} />
      )}
      {page === "success" && (
        <SuccessPage onContinue={() => setPage("home")} />
      )}

      <footer className="bg-white border-t border-slate-100 mt-12 py-8">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-blue-700 rounded-md flex items-center justify-center">
              <span className="text-white text-xs font-black">S</span>
            </div>
            <span className="font-black text-slate-700">swiftshop</span>
          </div>
          <p className="text-xs text-slate-400">© 2026 SwiftShop. All rights reserved.</p>
          <div className="flex gap-4 text-xs text-slate-400">
            <span className="hover:text-blue-700 cursor-pointer">Privacy</span>
            <span className="hover:text-blue-700 cursor-pointer">Terms</span>
            <span className="hover:text-blue-700 cursor-pointer">Support</span>
          </div>
        </div>
      </footer>
    </div>
  );
}