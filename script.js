// IMPORTANT: Replace this with your WhatsApp number including country code, digits only.
// Example for India: 919876543210
const WHATSAPP_NUMBER = "919175048236";
const PAGE_SIZE = 24;
let visibleCount = PAGE_SIZE;
let searchTerm = "";

const allProducts = window.VELLAFLEX_PRODUCTS || [];
const grid = document.getElementById("productGrid");
const searchInput = document.getElementById("productSearch");
const loadMore = document.getElementById("loadMore");

function whatsappLink(message) {
  if (!/^91\d{10}$/.test(WHATSAPP_NUMBER)) return "#contact";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
function updateWhatsAppLinks() {
  const general = whatsappLink("Hello VELLAFLEX! I would like to know more about your collection.");
  ["contactWhatsapp","floatingWhatsapp"].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.href = general;
  });
}
function renderPrices(category = "all") {
  const priceGrid = document.getElementById("pricingGrid");
  const items = (window.VELLAFLEX_PRICES || []).filter(item => category === "all" || item.category === category);
  priceGrid.innerHTML = items.map(item => `<article class="price-card"><p class="price-category">${item.category}</p><h3>${item.name}</h3><div class="retail-price">₹${item.retail.toLocaleString("en-IN")} <span>retail</span></div><div class="bulk-rates"><div><b>₹${item.bulk[0].toLocaleString("en-IN")}</b><span>5+ pcs</span></div><div><b>₹${item.bulk[1].toLocaleString("en-IN")}</b><span>10+ pcs</span></div><div><b>₹${item.bulk[2].toLocaleString("en-IN")}</b><span>50+ pcs</span></div></div></article>`).join("");
}
document.querySelectorAll("[data-price-filter]").forEach(button => button.addEventListener("click", () => {
  document.querySelectorAll("[data-price-filter]").forEach(b => b.classList.remove("active"));
  button.classList.add("active"); renderPrices(button.dataset.priceFilter);
}));
function renderProducts() {
  const filtered = allProducts.filter(p => p.name.toLowerCase().includes(searchTerm));
  const shown = filtered.slice(0, visibleCount);
  grid.innerHTML = "";
  if (!shown.length) {
    grid.innerHTML = '<div class="empty-state">No matching items found. Please try another search.</div>';
  } else {
    shown.forEach((p, index) => {
      const card = document.createElement("article");
      card.className = "product-card";
      const photo = document.createElement("div");
      photo.className = "product-photo";
      const img = document.createElement("img");
      img.src = p.image;
      img.alt = p.name;
      img.loading = "lazy";
      photo.appendChild(img);
      const info = document.createElement("div");
      info.className = "product-info";
      const heading = document.createElement("h3");
      heading.textContent = p.name;
      const desc = document.createElement("p");
      desc.textContent = "Handmade VELLAFLEX creation";
      const price = document.createElement("div");
      price.className = "product-price";
      price.textContent = "Price on request";
      const link = document.createElement("a");
      link.className = "product-inquire";
      link.textContent = "ENQUIRE ABOUT THIS";
      link.href = whatsappLink(`Hello VELLAFLEX! I am interested in ${p.name}. Please share details and price.`);
      link.target = "_blank";
      link.rel = "noopener";
      info.append(heading, desc, price, link);
      card.append(photo, info);
      grid.appendChild(card);
    });
  }
  loadMore.style.display = filtered.length > visibleCount ? "inline-flex" : "none";
}
searchInput.addEventListener("input", e => {
  searchTerm = e.target.value.trim().toLowerCase();
  visibleCount = PAGE_SIZE;
  renderProducts();
});
loadMore.addEventListener("click", () => { visibleCount += PAGE_SIZE; renderProducts(); });
document.getElementById("menuToggle").addEventListener("click", () => document.getElementById("mainNav").classList.toggle("open"));
document.querySelectorAll("#mainNav a").forEach(a => a.addEventListener("click", () => document.getElementById("mainNav").classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();
updateWhatsAppLinks();
renderProducts();
renderPrices();

// Automatic featured-product slideshow in the homepage hero
(() => {
  const slides = [...document.querySelectorAll(".hero-slide")];
  const dots = [...document.querySelectorAll("#heroDots button")];
  if (!slides.length) return;
  let current = 0;
  let timer;
  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.classList.toggle("active", i === current));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === current));
  }
  function restartTimer() {
    clearInterval(timer);
    timer = setInterval(() => showSlide(current + 1), 3500);
  }
  document.getElementById("heroPrev")?.addEventListener("click", () => { showSlide(current - 1); restartTimer(); });
  document.getElementById("heroNext")?.addEventListener("click", () => { showSlide(current + 1); restartTimer(); });
  dots.forEach((dot, i) => dot.addEventListener("click", () => { showSlide(i); restartTimer(); }));
  restartTimer();
})();
