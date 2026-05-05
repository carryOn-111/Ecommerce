import type { CartItem } from "../types";

interface CartPageProps {
  cart: CartItem[];
  onRemove: (id: number) => void;
  onUpdateQty: (id: number, qty: number) => void;
  onCheckout: () => void;
  onBackToShop: () => void;
}

export default function CartPage({
  cart,
  onRemove,
  onUpdateQty,
  onCheckout,
  onBackToShop,
}: CartPageProps) {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.originalPrice * item.qty, 0);
  const savings = subtotal - total;
  const shipping = total > 50 ? 0 : 4.99;

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBackToShop}
          className="text-blue-700 hover:text-blue-900 flex items-center gap-1 text-sm font-medium"
        >
          ← Back to Shop
        </button>
        <h2 className="text-2xl font-black text-slate-800">Your Cart</h2>
        <span className="bg-blue-100 text-blue-700 text-sm font-semibold px-2.5 py-0.5 rounded-full">
          {cart.length} items
        </span>
      </div>

      {cart.length === 0 ? (
        <div className="text-center py-24">
          <span className="text-6xl block mb-4">🛒</span>
          <p className="text-xl font-semibold text-slate-700 mb-2">Your cart is empty</p>
          <p className="text-slate-500 mb-6">Add some products to get started!</p>
          <button
            onClick={onBackToShop}
            className="bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold hover:bg-blue-800 transition-colors"
          >
            Start Shopping
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-slate-100 p-4 flex gap-4 items-center hover:border-blue-200 transition-colors"
              >
                <div className="bg-gradient-to-br from-blue-50 to-slate-100 w-20 h-20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-3xl">{item.emoji}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <h4 className="font-semibold text-slate-800 text-sm truncate">{item.name}</h4>
                  <p className="text-xs text-slate-500 mb-2">{item.category}</p>
                  <div className="flex items-center gap-3">
                    <div className="flex items-center border border-slate-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty - 1)}
                        className="px-3 py-1 text-slate-600 hover:bg-slate-100 text-sm font-bold"
                      >
                        −
                      </button>
                      <span className="px-3 py-1 text-sm font-semibold text-slate-700">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => onUpdateQty(item.id, item.qty + 1)}
                        className="px-3 py-1 text-slate-600 hover:bg-slate-100 text-sm font-bold"
                      >
                        +
                      </button>
                    </div>
                    <button
                      onClick={() => onRemove(item.id)}
                      className="text-red-400 hover:text-red-600 text-xs"
                    >
                      Remove
                    </button>
                  </div>
                </div>

                <div className="text-right flex-shrink-0">
                  <p className="font-bold text-blue-700">${(item.price * item.qty).toFixed(2)}</p>
                  <p className="text-xs text-slate-400 line-through">
                    ${(item.originalPrice * item.qty).toFixed(2)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl border border-slate-100 p-5 sticky top-24">
              <h3 className="font-bold text-slate-800 mb-4">Order Summary</h3>

              <div className="space-y-3 text-sm mb-4">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-green-600 font-medium">
                  <span>Savings</span>
                  <span>-${savings.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Shipping</span>
                  <span>
                    {shipping === 0 ? (
                      <span className="text-green-600 font-medium">Free</span>
                    ) : (
                      `$${shipping.toFixed(2)}`
                    )}
                  </span>
                </div>
              </div>

              <div className="border-t border-slate-100 pt-3 mb-5">
                <div className="flex justify-between font-black text-slate-800 text-lg">
                  <span>Total</span>
                  <span>${(total + shipping).toFixed(2)}</span>
                </div>
                {total <= 50 && (
                  <p className="text-xs text-blue-600 mt-1">
                    Add ${(50 - total).toFixed(2)} more for free shipping
                  </p>
                )}
              </div>

              <button
                onClick={onCheckout}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3.5 rounded-xl transition-colors text-sm"
              >
                Proceed to Checkout →
              </button>
              <button
                onClick={onBackToShop}
                className="w-full mt-2 border border-slate-200 text-slate-600 hover:bg-slate-50 font-medium py-2.5 rounded-xl transition-colors text-sm"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
