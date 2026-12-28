const $ = id => document.getElementById(id);
let cart = [];
try { cart = JSON.parse(localStorage.getItem("cart")) || []; } catch {}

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
function card(p, i) {
  const img = p.colors ? p.colors[0].image : p.image;
  const pic = `<div class="pic">${img ? `<img src="${img}" alt="${p.name}">` : p.emoji}</div>
    <h3>${p.name}</h3><p>${p.price} ${CURRENCY}</p>`;
  return p.id
    ? `<article><a href="product.html?id=${p.id}">${pic}<span class="btn">اختر المقاس واللون</span></a></article>`
    : `<article>${pic}<button data-add="${i}">أضف إلى السلة</button></article>`;
}
function show(cat) {
  $("grid").innerHTML = PRODUCTS.map((p, i) => cat !== "الكل" && p.category !== cat ? "" : card(p, i)).join("");
  [...$("filters").children].forEach(b => b.classList.toggle("on", b.textContent === cat));
}
if ($("grid")) {
  ["الكل", ...new Set(PRODUCTS.map(p => p.category))].forEach(c => {
    const b = document.createElement("button");
    b.textContent = c;
    b.onclick = () => show(c);
    $("filters").append(b);
  });
  show("الكل");
}

// صفحة المنتج
if ($("product")) {
  const id = new URLSearchParams(location.search).get("id");
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS.find(x => x.id);
  let color = p.colors[0], size = "";
  $("product").innerHTML = `
    <img id="main" src="${color.image}" alt="${p.name} ${color.name}">
    <div>
      <h1>${p.name}</h1>
      <p class="price">${p.price} ${CURRENCY}</p>
      <h3>اللون: <span id="colorName">${color.name}</span></h3>
      <div class="opts">${p.colors.map((c, i) => `<button class="dot" data-color="${i}" style="background:${c.code}" aria-label="${c.name}"></button>`).join("")}</div>
      <h3>المقاس</h3>
      <div class="opts" dir="ltr">${p.sizes.map(z => `<button data-size="${z}">${z}</button>`).join("")}</div>
      <button class="btn" id="addThis">أضف إلى السلة</button>
      <p id="note" role="status"></p>
    </div>`;
  const mark = () => {
    $("product").querySelectorAll("[data-color]").forEach(b => b.classList.toggle("on", p.colors[b.dataset.color] === color));
    $("product").querySelectorAll("[data-size]").forEach(b => b.classList.toggle("on", b.dataset.size === size));
  };
  $("product").addEventListener("click", e => {
    const d = e.target.dataset;
    if (d.color !== undefined) {
      color = p.colors[d.color];
      $("main").src = color.image;
      $("main").alt = `${p.name} ${color.name}`;
      $("colorName").textContent = color.name;
      $("note").textContent = "";
    }
    if (d.size) { size = d.size; $("note").textContent = ""; }
    if (e.target.id === "addThis") {
      if (!size) return $("note").textContent = "اختر المقاس أولاً.";
      cart.push({ name: `${p.name} - ${color.name} - ${size}`, price: p.price });
      render();
      $("note").textContent = "تمت الإضافة إلى السلة.";
    }
    mark();
  });
  mark();
}

// السلة
const total = () => cart.reduce((s, p) => s + p.price, 0);
function render() {
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch {}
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
