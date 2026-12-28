const $ = id => document.getElementById(id);
const cart = [];

// الوضع الليلي والنهاري
function setTheme(t) {
  document.documentElement.dataset.theme = t;
  $("theme").textContent = t === "dark" ? "☀️" : "🌙";
  try { localStorage.setItem("theme", t); } catch {}
}
let saved;
try { saved = localStorage.getItem("theme"); } catch {}
setTheme(saved || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light"));
$("theme").onclick = () => setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");

// المنتجات والتصنيفات
function show(cat) {
  $("grid").innerHTML = PRODUCTS.map((p, i) => cat !== "الكل" && p.category !== cat ? "" : `
    <article>
      <div class="pic">${p.image ? `<img src="${p.image}" alt="${p.name}">` : p.emoji}</div>
      <h3>${p.name}</h3><p>${p.price} ${CURRENCY}</p>
      <button data-add="${i}">أضف إلى السلة</button>
    </article>`).join("");
  [...$("filters").children].forEach(b => b.classList.toggle("on", b.textContent === cat));
}
["الكل", ...new Set(PRODUCTS.map(p => p.category))].forEach(c => {
  const b = document.createElement("button");
  b.textContent = c;
  b.onclick = () => show(c);
  $("filters").append(b);
});
show("الكل");

// السلة
const total = () => cart.reduce((s, p) => s + p.price, 0);
function render() {
  $("count").textContent = cart.length;
  $("items").innerHTML = cart.length
    ? cart.map((p, i) => `<li>${p.name} (${p.price} ${CURRENCY}) <button data-del="${i}">حذف</button></li>`).join("")
    : "<li>السلة فارغة، أضف قطعة من المنتجات.</li>";
  $("total").textContent = `المجموع: ${total()} ${CURRENCY}`;
}
document.addEventListener("click", e => {
  const { add, del } = e.target.dataset;
  if (add !== undefined) cart.push(PRODUCTS[add]);
  if (del !== undefined) cart.splice(del, 1);
  if (add !== undefined || del !== undefined) render();
});
$("openCart").onclick = () => $("cart").showModal();
$("close").onclick = () => $("cart").close();
$("order").onclick = () => {
  if (!cart.length) return;
  const msg = "طلب جديد من Sefar:\n" + cart.map(p => "- " + p.name).join("\n") + `\nالمجموع: ${total()} ${CURRENCY}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`, "_blank");
};
render();
