import { useState } from "react";
import type { CartItem } from "../types";

interface CheckoutPageProps {
  cart: CartItem[];
  onBackToCart: () => void;
  onPlaceOrder: () => void;
}

interface FormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zip: string;
  country: string;
  cardName: string;
  cardNumber: string;
  expiry: string;
  cvv: string;
  saveInfo: boolean;
}

interface FieldProps {
  label: string;
  type?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string;
  className?: string;
}

function Field({ label, type = "text", value, onChange, placeholder, error, className = "" }: FieldProps) {
  return (
    <div className={className}>
      <label className="block text-xs font-semibold text-slate-600 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className={`w-full px-3 py-2.5 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-blue-400 ${
          error ? "border-red-400 bg-red-50" : "border-slate-200 bg-white"
        }`}
      />
      {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
    </div>
  );
}

export default function CheckoutPage({ cart, onBackToCart, onPlaceOrder }: CheckoutPageProps) {
  const [form, setForm] = useState<FormState>({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", state: "", zip: "", country: "Philippines",
    cardName: "", cardNumber: "", expiry: "", cvv: "",
    saveInfo: false,
  });
  const [step, setStep] = useState(1);
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});

  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipping = total > 50 ? 0 : 4.99;
  const grand = total + shipping;

  const update = (key: keyof FormState, value: string | boolean) =>
    setForm((f) => ({ ...f, [key]: value }));

  const validateStep1 = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.firstName) e.firstName = "Required";
    if (!form.lastName) e.lastName = "Required";
    if (!form.email || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email required";
    if (!form.phone) e.phone = "Required";
    if (!form.address) e.address = "Required";
    if (!form.city) e.city = "Required";
    if (!form.zip) e.zip = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const validateStep2 = () => {
    const e: Partial<Record<keyof FormState, string>> = {};
    if (!form.cardName) e.cardName = "Required";
    if (!form.cardNumber || form.cardNumber.replace(/\s/g, "").length < 16) e.cardNumber = "Valid card number required";
    if (!form.expiry) e.expiry = "Required";
    if (!form.cvv || form.cvv.length < 3) e.cvv = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const stepLabels = ["Shipping", "Payment", "Review"];

  return (
    <main className="max-w-5xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <button
          onClick={onBackToCart}
          className="text-blue-700 hover:text-blue-900 flex items-center gap-1 text-sm font-medium"
        >
          ← Back to Cart
        </button>
        <h2 className="text-2xl font-black text-slate-800">Checkout</h2>
      </div>

      {/* Step Indicator */}
      <div className="flex items-center gap-2 mb-8">
        {stepLabels.map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`flex items-center gap-2 ${step > i + 1 ? "text-green-600" : step === i + 1 ? "text-blue-700" : "text-slate-400"}`}>
              <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold ${step > i + 1 ? "bg-green-100 text-green-700" : step === i + 1 ? "bg-blue-700 text-white" : "bg-slate-100 text-slate-400"}`}>
                {step > i + 1 ? "✓" : i + 1}
              </div>
              <span className="text-sm font-semibold hidden sm:block">{s}</span>
            </div>
            {i < 2 && <div className={`h-px w-8 sm:w-16 ${step > i + 1 ? "bg-green-400" : "bg-slate-200"}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">

          {/* Step 1 — Shipping */}
          {step === 1 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h3 className="font-bold text-slate-800 mb-4">📦 Shipping Information</h3>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <Field label="First Name" value={form.firstName} onChange={(v) => update("firstName", v)} error={errors.firstName} />
                <Field label="Last Name" value={form.lastName} onChange={(v) => update("lastName", v)} error={errors.lastName} />
              </div>
              <div className="grid grid-cols-2 gap-3 mb-3">
                <Field label="Email Address" type="email" value={form.email} onChange={(v) => update("email", v)} error={errors.email} />
                <Field label="Phone Number" type="tel" value={form.phone} onChange={(v) => update("phone", v)} placeholder="+63 9XX XXX XXXX" error={errors.phone} />
              </div>
              <Field label="Street Address" value={form.address} onChange={(v) => update("address", v)} placeholder="House/Unit No., Street Name, Barangay" error={errors.address} className="mb-3" />
              <div className="grid grid-cols-3 gap-3 mb-3">
                <Field label="City / Municipality" value={form.city} onChange={(v) => update("city", v)} error={errors.city} />
                <Field label="Province / State" value={form.state} onChange={(v) => update("state", v)} />
                <Field label="ZIP Code" value={form.zip} onChange={(v) => update("zip", v)} error={errors.zip} />
              </div>
              <div className="mb-5">
                <label className="block text-xs font-semibold text-slate-600 mb-1">Country</label>
                <select
                  value={form.country}
                  onChange={(e) => update("country", e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
                >
                  <option>Philippines</option>
                  <option>United States</option>
                  <option>Singapore</option>
                  <option>Japan</option>
                  <option>Australia</option>
                </select>
              </div>
              <button
                onClick={() => validateStep1() && setStep(2)}
                className="w-full bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-colors"
              >
                Continue to Payment →
              </button>
            </div>
          )}

          {/* Step 2 — Payment */}
          {step === 2 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h3 className="font-bold text-slate-800 mb-4">💳 Payment Details</h3>
              <div className="bg-gradient-to-r from-blue-700 to-blue-500 rounded-xl p-5 mb-5 text-white">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <p className="text-blue-200 text-xs">SwiftShop</p>
                    <p className="font-bold text-lg">SECURE PAYMENT</p>
                  </div>
                  <span className="text-2xl">💳</span>
                </div>
                <p className="tracking-widest font-mono text-lg">{form.cardNumber || "•••• •••• •••• ••••"}</p>
                <div className="flex justify-between mt-3 text-sm">
                  <p>{form.cardName || "CARD HOLDER"}</p>
                  <p>{form.expiry || "MM/YY"}</p>
                </div>
              </div>
              <Field label="Name on Card" value={form.cardName} onChange={(v) => update("cardName", v)} placeholder="As it appears on your card" error={errors.cardName} className="mb-3" />
              <Field
                label="Card Number"
                value={form.cardNumber}
                onChange={(v) => update("cardNumber", v.replace(/[^0-9]/g, "").replace(/(.{4})/g, "$1 ").trim())}
                placeholder="0000 0000 0000 0000"
                error={errors.cardNumber}
                className="mb-3"
              />
              <div className="grid grid-cols-2 gap-3 mb-5">
                <Field label="Expiry Date" value={form.expiry} onChange={(v) => update("expiry", v)} placeholder="MM/YY" error={errors.expiry} />
                <Field label="CVV" value={form.cvv} onChange={(v) => update("cvv", v.slice(0, 4))} placeholder="•••" error={errors.cvv} />
              </div>
              <div className="flex gap-2 mb-5">
                <input
                  type="checkbox"
                  checked={form.saveInfo}
                  onChange={(e) => update("saveInfo", e.target.checked)}
                  className="mt-0.5"
                />
                <label className="text-sm text-slate-600">Save card for future purchases</label>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(1)} className="flex-1 border border-slate-200 text-slate-600 font-semibold py-3 rounded-xl hover:bg-slate-50">
                  ← Back
                </button>
                <button onClick={() => validateStep2() && setStep(3)} className="flex-1 bg-blue-700 hover:bg-blue-800 text-white font-bold py-3 rounded-xl transition-colors">
                  Review Order →
                </button>
              </div>
            </div>
          )}

          {/* Step 3 — Review */}
          {step === 3 && (
            <div className="bg-white rounded-2xl border border-slate-100 p-6">
              <h3 className="font-bold text-slate-800 mb-4">✅ Review Your Order</h3>
              <div className="bg-blue-50 rounded-xl p-4 mb-4">
                <p className="text-xs font-bold text-blue-700 uppercase mb-2">Shipping To</p>
                <p className="text-sm text-slate-700 font-medium">{form.firstName} {form.lastName}</p>
                <p className="text-sm text-slate-600">{form.address}, {form.city}</p>
                <p className="text-sm text-slate-600">{form.state} {form.zip}, {form.country}</p>
                <p className="text-sm text-slate-500">{form.email} · {form.phone}</p>
              </div>
              <div className="bg-slate-50 rounded-xl p-4 mb-5">
                <p className="text-xs font-bold text-slate-500 uppercase mb-2">Payment</p>
                <p className="text-sm text-slate-700">Card ending in {form.cardNumber.slice(-4) || "####"}</p>
              </div>
              <div className="space-y-2 mb-5">
                {cart.map((item) => (
                  <div key={item.id} className="flex items-center gap-3 bg-slate-50 rounded-lg p-3">
                    <span className="text-2xl">{item.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-slate-700 truncate">{item.name}</p>
                      <p className="text-xs text-slate-500">Qty: {item.qty}</p>
                    </div>
                    <p className="font-bold text-blue-700 text-sm">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                ))}
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="flex-1 border border-slate-200 text-slate-600 font-semibold py-3 rounded-xl hover:bg-slate-50">
                  ← Back
                </button>
                <button onClick={onPlaceOrder} className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-xl transition-colors">
                  🎉 Place Order · ${grand.toFixed(2)}
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-2xl border border-slate-100 p-5 sticky top-24">
            <h3 className="font-bold text-slate-800 mb-3 text-sm">Order Summary</h3>
            <div className="space-y-2 mb-3 max-h-48 overflow-y-auto">
              {cart.map((item) => (
                <div key={item.id} className="flex items-center gap-2 text-xs">
                  <span>{item.emoji}</span>
                  <span className="flex-1 text-slate-600 truncate">{item.name} ×{item.qty}</span>
                  <span className="font-semibold text-slate-700">${(item.price * item.qty).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="border-t border-slate-100 pt-3 space-y-2 text-sm">
              <div className="flex justify-between text-slate-500">
                <span>Subtotal</span><span>${total.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-500">
                <span>Shipping</span>
                <span>{shipping === 0 ? <span className="text-green-600 font-medium">Free</span> : `$${shipping.toFixed(2)}`}</span>
              </div>
              <div className="flex justify-between font-black text-slate-800 text-base pt-1 border-t border-slate-100">
                <span>Total</span><span>${grand.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
