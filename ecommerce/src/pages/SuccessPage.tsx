interface SuccessPageProps {
  onContinue: () => void;
}

export default function SuccessPage({ onContinue }: SuccessPageProps) {
  return (
    <main className="max-w-xl mx-auto px-4 py-16 text-center">
      <div className="bg-white rounded-2xl border border-slate-100 p-10">
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-5">
          <span className="text-4xl">🎉</span>
        </div>
        <h2 className="text-2xl font-black text-slate-800 mb-2">Order Placed!</h2>
        <p className="text-slate-500 mb-1">Thank you for shopping with SwiftShop</p>
        <p className="text-slate-400 text-sm mb-6">
          Your order confirmation has been sent to your email.
        </p>
        <div className="bg-blue-50 rounded-xl p-4 mb-6 text-left">
          <p className="text-xs font-bold text-blue-700 mb-2">ESTIMATED DELIVERY</p>
          <p className="text-sm font-semibold text-slate-700">3–5 Business Days</p>
          <p className="text-xs text-slate-500 mt-1">Track your order in My Orders</p>
        </div>
        <button
          onClick={onContinue}
          className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-colors"
        >
          Continue Shopping
        </button>
      </div>
    </main>
  );
}
