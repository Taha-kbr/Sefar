<!doctype html>
<html lang="ar" dir="rtl">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>هودي | Sefar</title>
<link href="https://fonts.googleapis.com/css2?family=Alexandria:wght@300;500;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>
<header>
  <a class="logo" href="index.html" dir="ltr">Sefar</a>
  <nav><a href="index.html#products">المنتجات</a><a href="#contact">تواصل معنا</a></nav>
  <button id="theme" aria-label="تبديل الوضع">🌙</button>
  <button id="openCart">السلة <b id="count">0</b></button>
</header>

<main>
  <section id="product"></section>
</main>

<dialog id="cart">
  <h2>سلتك</h2>
  <ul id="items"></ul>
  <p id="total"></p>
  <button class="btn" id="order">اطلب عبر واتساب</button>
  <button id="close">إغلاق</button>
</dialog>

<footer id="contact">
  <strong dir="ltr">Sefar</strong>
  <p>للطلب والاستفسار راسلنا على واتساب.</p>
</footer>

<script src="products.js"></script>
<script src="script.js"></script>
</body>
</html>
