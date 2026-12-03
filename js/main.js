// ===== Datos del menú =====
const menu = [
  { nombre: "Espresso", precio: 2.0, categoria: "caliente", emoji: "☕", desc: "Intenso y aromático, extraído en 25 segundos." },
  { nombre: "Cappuccino", precio: 3.2, categoria: "caliente", emoji: "🥛", desc: "Espresso con leche vaporizada y espuma cremosa." },
  { nombre: "Mocaccino", precio: 3.8, categoria: "caliente", emoji: "🍫", desc: "Espresso, chocolate oscuro y leche." },
  { nombre: "Cold Brew", precio: 3.5, categoria: "frio", emoji: "🧊", desc: "Infusión en frío durante 18 horas." },
  { nombre: "Frappé de caramelo", precio: 4.2, categoria: "frio", emoji: "🥤", desc: "Café batido con hielo y caramelo casero." },
  { nombre: "Té helado de durazno", precio: 3.0, categoria: "frio", emoji: "🍑", desc: "Té negro, durazno natural y un toque de menta." },
  { nombre: "Cheesecake", precio: 4.5, categoria: "postre", emoji: "🍰", desc: "Cremoso, con salsa de frutos rojos." },
  { nombre: "Croissant", precio: 2.5, categoria: "postre", emoji: "🥐", desc: "Hojaldrado, horneado cada mañana." },
  { nombre: "Brownie", precio: 3.0, categoria: "postre", emoji: "🟫", desc: "Chocolate al 70% con nueces." },
];

const menuGrid = document.getElementById("menuGrid");
const filters = document.getElementById("filters");

function renderMenu(categoria = "todos") {
  const items = categoria === "todos" ? menu : menu.filter((i) => i.categoria === categoria);
  menuGrid.innerHTML = items
    .map(
      (i) => `
      <article class="menu-item">
        <span class="menu-item__emoji">${i.emoji}</span>
        <div class="menu-item__head">
          <h3>${i.nombre}</h3>
          <span class="menu-item__price">$${i.precio.toFixed(2)}</span>
        </div>
        <p>${i.desc}</p>
      </article>`
    )
    .join("");
}

filters.addEventListener("click", (e) => {
  const btn = e.target.closest(".filter");
  if (!btn) return;
  filters.querySelectorAll(".filter").forEach((b) => b.classList.remove("active"));
  btn.classList.add("active");
  renderMenu(btn.dataset.filter);
});

renderMenu();

// ===== Menú móvil =====
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
navToggle.addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => navLinks.classList.remove("open"))
);

// ===== Modo oscuro (persistente) =====
const themeBtn = document.getElementById("themeBtn");
function applyTheme(dark) {
  document.body.classList.toggle("dark", dark);
  themeBtn.textContent = dark ? "☀️" : "🌙";
}
applyTheme(localStorage.getItem("tema") === "oscuro");
themeBtn.addEventListener("click", () => {
  const dark = !document.body.classList.contains("dark");
  applyTheme(dark);
  localStorage.setItem("tema", dark ? "oscuro" : "claro");
});

// ===== Estado abierto / cerrado =====
(function updateStatus() {
  const now = new Date();
  const day = now.getDay(); // 0 = domingo
  const hour = now.getHours();
  const open = day !== 0 && hour >= 7 && hour < 20;
  document.getElementById("openStatus").textContent = open
    ? "🟢 Abierto ahora — ¡te esperamos!"
    : "🔴 Cerrado ahora — abrimos de lunes a sábado a las 7:00";
})();

// ===== Animaciones al hacer scroll + contadores =====
function animateCounter(el) {
  const target = +el.dataset.target;
  const duration = 1500;
  const start = performance.now();
  function step(now) {
    const progress = Math.min((now - start) / duration, 1);
    el.textContent = Math.floor(progress * target).toLocaleString("es");
    if (progress < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
}

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      if (entry.target.classList.contains("counter")) animateCounter(entry.target);
      else entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    });
  },
  { threshold: 0.3 }
);
document.querySelectorAll(".reveal, .counter").forEach((el) => observer.observe(el));

// ===== Botón volver arriba =====
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => toTop.classList.toggle("show", window.scrollY > 400));
toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// ===== Validación del formulario =====
const form = document.getElementById("contactForm");
const formMsg = document.getElementById("formMsg");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  let valid = true;
  form.querySelectorAll("input, textarea").forEach((field) => {
    const ok = field.checkValidity() && field.value.trim() !== "";
    field.classList.toggle("invalid", !ok);
    if (!ok) valid = false;
  });

  if (!valid) {
    formMsg.textContent = "Por favor completa todos los campos correctamente.";
    formMsg.className = "form__msg error";
    return;
  }
  const nombre = form.nombre.value.trim();
  formMsg.textContent = `¡Gracias, ${nombre}! Te responderemos pronto.`;
  formMsg.className = "form__msg ok";
  form.reset();
});

// ===== Año en el footer =====
document.getElementById("year").textContent = new Date().getFullYear();
