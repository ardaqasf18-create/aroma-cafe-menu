"use strict";

// Replace this example with the cafe's WhatsApp number in international format.
const CAFE_WHATSAPP = "905551234567";

const menuItems = [
  {
    name: "Flat White",
    category: "Sıcak Kahveler",
    description: "Dengeli espresso ve ipeksi süt köpüğü.",
    price: "₺125",
    image: "photo-1442512595331-e89e73853f31",
    alt: "Taze hazırlanmış sıcak kahve",
  },
  {
    name: "Aroma Latte",
    category: "Sıcak Kahveler",
    description: "Çift shot espresso, kadifemsi süt.",
    price: "₺145",
    image: "photo-1511920170033-f8396924c348",
    alt: "Sütlü kahve ve latte sanatı",
  },
  {
    name: "V60 Pour Over",
    category: "Sıcak Kahveler",
    description: "Günün çekirdeğiyle, el demleme.",
    price: "₺155",
    image: "photo-1498804103079-a6351b050096",
    alt: "Filtre kahve çekirdekleri ve demleme",
  },
  {
    name: "Karamelli Cold Brew",
    category: "Soğuk İçecekler",
    description: "18 saat soğuk demlenmiş, ferah ve yumuşak.",
    price: "₺155",
    image: "photo-1461023058943-07fcbe16d735",
    alt: "Buzlu soğuk kahve",
  },
  {
    name: "Iced Matcha",
    category: "Soğuk İçecekler",
    description: "Japon matcha çayı, süt ve bol buz.",
    price: "₺165",
    image: "photo-1544145945-f90425340c7e",
    alt: "Buzlu ve serinletici içecek",
  },
  {
    name: "Portakallı Espresso",
    category: "Soğuk İçecekler",
    description: "Espresso, taze portakal ve soda.",
    price: "₺150",
    image: "photo-1509042239860-f550ce710b93",
    alt: "Soğuk kahve içeceği",
  },
  {
    name: "San Sebastian",
    category: "Tatlılar",
    description: "Dışı karamelize, içi yumuşacık cheesecake.",
    price: "₺185",
    image: "photo-1578985545062-69928b1d9587",
    alt: "Günün taze cheesecake tatlısı",
  },
  {
    name: "Çikolatalı Brownie",
    category: "Tatlılar",
    description: "Yoğun çikolata, hafif çıtır dış ve sıcak servis.",
    price: "₺145",
    image: "photo-1563805042-7684c019e1cb",
    alt: "Çikolatalı tatlı ve dondurma",
  },
  {
    name: "Mevsim Tartı",
    category: "Tatlılar",
    description: "Günün meyveleriyle hazırlanan ev yapımı tart.",
    price: "₺165",
    image: "photo-1488477181946-6428a0291777",
    alt: "Meyveli ev yapımı tatlı",
  },
  {
    name: "Aroma Kahvaltı",
    category: "Kahvaltı",
    description: "Peynir, zeytin, yumurta ve fırın ekmeği.",
    price: "₺320",
    image: "photo-1525351484163-7529414344d8",
    alt: "Taze malzemelerle kahvaltı tabağı",
  },
  {
    name: "Avokadolu Ekşi Maya",
    category: "Kahvaltı",
    description: "Ezilmiş avokado, poşe yumurta ve ekşi maya.",
    price: "₺265",
    image: "photo-1533089860892-a7c6f0a88666",
    alt: "Avokado ve yumurtayla hazırlanan kahvaltı",
  },
  {
    name: "Granola Kasesi",
    category: "Kahvaltı",
    description: "Ev yapımı granola, yoğurt ve mevsim meyveleri.",
    price: "₺215",
    image: "photo-1490645935967-10de6ba17061",
    alt: "Renkli ve taze kahvaltı kasesi",
  },
];

const menuGrid = document.querySelector("#menu-grid");
const filterButtons = document.querySelectorAll(".filter-button");
const reservationForm = document.querySelector("#reservation-form");
const reservationDate = document.querySelector("#reservation-date");

document.querySelector("#year").textContent = new Date().getFullYear();

const today = new Date();
reservationDate.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
  .toISOString()
  .slice(0, 10);

function renderMenu(category = "Tümü") {
  const items = category === "Tümü"
    ? menuItems
    : menuItems.filter((item) => item.category === category);

  menuGrid.setAttribute("aria-busy", "true");
  menuGrid.innerHTML = items.map((item, index) => `
    <article class="menu-card" style="animation-delay:${index * 35}ms">
      <div class="menu-photo">
        <img src="https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=700&q=80"
             alt="${item.alt}" loading="${index < 4 ? "eager" : "lazy"}">
        <span class="menu-category">${item.category}</span>
      </div>
      <div class="menu-info">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-meta"><span>AROMA'DA FAVORİ</span><strong>${item.price}</strong></div>
      </div>
    </article>
  `).join("");
  menuGrid.setAttribute("aria-busy", "false");
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((filter) => {
      const isActive = filter === button;
      filter.classList.toggle("is-active", isActive);
      filter.setAttribute("aria-pressed", String(isActive));
    });
    menuGrid.classList.remove("menu-grid-enter");
    renderMenu(button.dataset.category);
    requestAnimationFrame(() => menuGrid.classList.add("menu-grid-enter"));
  });
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Menüyü aç" : "Menüyü kapat");
  navLinks.classList.toggle("is-open", !isExpanded);
});

navLinks.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Menüyü aç");
    navLinks.classList.remove("is-open");
  }
});

reservationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!reservationForm.reportValidity()) return;

  const formData = new FormData(reservationForm);
  const date = new Date(`${formData.get("date")}T00:00:00`);
  const formattedDate = new Intl.DateTimeFormat("tr-TR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
  const message = [
    "Merhaba, masa rezervasyonu yapmak istiyorum.",
    "",
    `İsim: ${formData.get("name")}`,
    `Kişi sayısı: ${formData.get("guests")}`,
    `Tarih: ${formattedDate}`,
    `Saat: ${formData.get("time")}`,
  ].join("\n");

  window.open(
    `https://wa.me/${CAFE_WHATSAPP}?text=${encodeURIComponent(message)}`,
    "_blank",
    "noopener,noreferrer",
  );
});

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => revealObserver.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

renderMenu();
