import type { Product } from "../types";

export const PRODUCTS: Product[] = [
  { id: 1, name: "AirFlow Pro Headphones", category: "Electronics", price: 89.99, originalPrice: 129.99, rating: 4.8, reviews: 2341, emoji: "🎧", desc: "Studio-quality sound with active noise cancellation and 30-hr battery." },
  { id: 2, name: "UltraWatch Series X", category: "Wearables", price: 199.99, originalPrice: 249.99, rating: 4.7, reviews: 1890, emoji: "⌚", desc: "Health tracking, GPS, sapphire crystal display and 7-day battery life." },
  { id: 3, name: "Swift Mechanical Keyboard", category: "Accessories", price: 64.99, originalPrice: 84.99, rating: 4.9, reviews: 3102, emoji: "⌨️", desc: "Tactile clicky switches, RGB backlit, aluminium frame, TKL layout." },
  { id: 4, name: "ClearView Monitor 27\"", category: "Electronics", price: 349.99, originalPrice: 449.99, rating: 4.6, reviews: 987, emoji: "🖥️", desc: "4K IPS panel, 144Hz refresh, 1ms response time, HDR600 certified." },
  { id: 5, name: "ErgoPro Mouse", category: "Accessories", price: 44.99, originalPrice: 59.99, rating: 4.5, reviews: 2210, emoji: "🖱️", desc: "Ergonomic vertical design, 7 programmable buttons, silent clicks." },
  { id: 6, name: "Nova Webcam 4K", category: "Electronics", price: 79.99, originalPrice: 109.99, rating: 4.4, reviews: 1543, emoji: "📷", desc: "4K 30fps, auto-focus, ring light included, plug-and-play USB-C." },
  { id: 7, name: "DeskMate Standing Desk", category: "Furniture", price: 299.99, originalPrice: 399.99, rating: 4.7, reviews: 765, emoji: "🪑", desc: "Electric adjustable height 60–120cm, 3 memory presets, quiet motor." },
  { id: 8, name: "ZenPad 11 Tablet", category: "Electronics", price: 249.99, originalPrice: 329.99, rating: 4.6, reviews: 2034, emoji: "📱", desc: "2K AMOLED display, octa-core CPU, 10,000mAh battery, stylus support." },
  { id: 9, name: "TurboCharge 65W Hub", category: "Accessories", price: 34.99, originalPrice: 49.99, rating: 4.8, reviews: 4521, emoji: "🔌", desc: "6-in-1 USB-C hub: 4K HDMI, 100W PD, SD/TF reader, 2× USB-A." },
  { id: 10, name: "CloudBook Air 14", category: "Computers", price: 799.99, originalPrice: 999.99, rating: 4.9, reviews: 3312, emoji: "💻", desc: "Ultra-thin 14\", 16GB RAM, 512GB SSD, 18-hr battery, OLED display." },
  { id: 11, name: "SoundBar Elite 2.1", category: "Electronics", price: 149.99, originalPrice: 199.99, rating: 4.5, reviews: 1122, emoji: "🔊", desc: "Dolby Atmos, 120W RMS, wireless subwoofer, HDMI ARC, Bluetooth 5.2." },
  { id: 12, name: "StreamDeck Mini", category: "Accessories", price: 59.99, originalPrice: 79.99, rating: 4.7, reviews: 2890, emoji: "🎮", desc: "15 customizable LCD keys, one-touch workflow control, USB-C." },
];

export const CATEGORIES: string[] = [
  "All",
  ...Array.from(new Set(PRODUCTS.map((p) => p.category))),
];
