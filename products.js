// عدّل هذا الملف فقط لإضافة منتجاتك
const WHATSAPP = "";          // رقمك مع رمز الدولة، أرقام فقط
const CURRENCY = "$";         // غيّر العملة
const PRODUCTS = [
  { id: "hoodie", name: "هودي أوفرسايز", price: 30, category: "رجالي",
    sizes: ["S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "رمادي", code: "#b4b4b4", image: "hoodie-gray.jpg" },
      { name: "أسود",  code: "#141414", image: "hoodie-black.jpg" }
    ] },
  // image: مسار الصورة مثل "images/shirt.jpg" (اتركه فارغاً لعرض الرمز)
  { name: "تيشيرت أساسي", price: 15, category: "رجالي", emoji: "👕", image: "" },
  { name: "بنطال جينز",   price: 30, category: "رجالي", emoji: "👖", image: "" },
  { name: "فستان صيفي",   price: 35, category: "نسائي", emoji: "👗", image: "" },
  { name: "بلوزة ناعمة",  price: 22, category: "نسائي", emoji: "👚", image: "" },
  { name: "جاكيت شتوي",   price: 55, category: "رجالي", emoji: "🧥", image: "" },
  { name: "طقم أطفال",    price: 20, category: "أطفال", emoji: "🧒", image: "" }
];
