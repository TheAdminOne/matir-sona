/* ============================================================
   Matir Sona — site scripts
   ============================================================ */

/* -------- BUSINESS CONFIG: replace with your real details -------- */
const BRAND_NAME = "Matir Sona (মাটির সোনা)";
const OWNER_WHATSAPP = "919999999999";      // country code + number, digits only
const INSTAGRAM_HANDLE = "matirsona.clay";  // your Instagram username
const INSTAGRAM_URL = "https://www.instagram.com/" + INSTAGRAM_HANDLE + "/";
const BASE_URL = "https://thefriendofficial.github.io/matir-sona";
/* ----------------------------------------------------------------- */

/* -------- sticky header -------- */
const header = document.querySelector(".site-header");
window.addEventListener("scroll", () => {
  if (header) header.classList.toggle("scrolled", window.scrollY > 10);
});

/* -------- mobile nav -------- */
const toggleBtn = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (toggleBtn && nav) {
  toggleBtn.addEventListener("click", () => {
    toggleBtn.classList.toggle("open");
    nav.classList.toggle("open");
  });
  nav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => {
      toggleBtn.classList.remove("open");
      nav.classList.remove("open");
    })
  );
}

/* -------- FAQ accordion -------- */
document.querySelectorAll(".faq-item").forEach((item) => {
  const q = item.querySelector(".faq-q");
  if (!q) return;
  q.addEventListener("click", () => {
    const wasOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item.open").forEach((o) => {
      o.classList.remove("open");
      o.querySelector(".faq-a").style.maxHeight = null;
    });
    if (!wasOpen) {
      item.classList.add("open");
      const a = item.querySelector(".faq-a");
      a.style.maxHeight = a.scrollHeight + "px";
    }
  });
});

/* -------- pageload: open first FAQ (if any) -------- */
window.addEventListener("DOMContentLoaded", () => {
  const first = document.querySelector(".faq-item");
  if (first) {
    first.classList.add("open");
    const a = first.querySelector(".faq-a");
    if (a) a.style.maxHeight = a.scrollHeight + "px";
  }
});

/* -------- shop filters -------- */
const chips = document.querySelectorAll(".chip[data-filter]");
const cards = document.querySelectorAll("[data-cat]");

function applyFilter(f) {
  if (!chips.length) return;
  const chip = Array.from(chips).find((c) => c.dataset.filter === f) || chips[0];
  chips.forEach((c) => c.classList.remove("active"));
  chip.classList.add("active");
  cards.forEach((card) => {
    const show = chip.dataset.filter === "all" || card.dataset.cat === chip.dataset.filter;
    card.classList.toggle("hidden", !show);
  });
}

if (chips.length) {
  const fromHash = window.location.hash.replace("#", "");
  if (fromHash && Array.from(chips).some((c) => c.dataset.filter === fromHash)) {
    applyFilter(fromHash);
  } else {
    applyFilter("all");
  }
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      const f = chip.dataset.filter;
      if (history.replaceState) history.replaceState(null, "", f === "all" ? "shop.html" : "shop.html#" + f);
      applyFilter(f);
    });
  });
}

/* -------- quantity stepper -------- */
document.querySelectorAll(".qty").forEach((box) => {
  const input = box.querySelector("input");
  box.querySelector("[data-minus]").addEventListener("click", () => {
    input.value = Math.max(1, parseInt(input.value || "1", 10) - 1);
  });
  box.querySelector("[data-plus]").addEventListener("click", () => {
    input.value = parseInt(input.value || "1", 10) + 1;
  });
});

/* -------- direct order buttons (product pages) -------- */
function directOrder(product, price) {
  const qty = 1;
  const msg =
    "Hi " + BRAND_NAME + "! 🌸\n\n" +
    "I would like to order:\n" +
    "• " + product + "\n" +
    "• Qty: " + qty + "\n" +
    "• Price: ₹" + price + "\n\n" +
    "Please share payment & delivery details. 😊";
  window.open("https://wa.me/" + OWNER_WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
}

/* -------- order page: product select fills summary -------- */
const orderForm = document.getElementById("orderForm");
const selProd = document.getElementById("selProd");
const sumImg = document.getElementById("sumImg");
const sumName = document.getElementById("sumName");
const sumPrice = document.getElementById("sumPrice");
const sumTotal = document.getElementById("sumTotal");

function currentProduct() {
  if (!selProd) return null;
  return JSON.parse(selProd.value || "null");
}

if (selProd) {
  const renderSummary = () => {
    const p = currentProduct();
    if (!p) return;
    const qtyEl = document.getElementById("qty");
    const qty = qtyEl ? parseInt(qtyEl.value || "1", 10) : 1;
    sumImg.src = p.img;
    sumImg.alt = p.name;
    sumName.textContent = p.name + " (×" + qty + ")";
    sumPrice.textContent = "₹" + (p.price * qty);
    sumTotal.textContent = "₹" + (p.price * qty);
  };
  selProd.addEventListener("change", renderSummary);
  const qtyEl = document.getElementById("qty");
  if (qtyEl) {
    qtyEl.addEventListener("change", renderSummary);
    qtyEl.addEventListener("input", renderSummary);
  }
  renderSummary();
}

/* -------- order form submit -------- */
if (orderForm) {
  orderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const p = currentProduct();
    const fd = new FormData(orderForm);
    const qty = parseInt(fd.get("qty") || "1", 10);
    const name = fd.get("name");
    const phone = fd.get("phone");
    const contact = fd.get("contact") || "WhatsApp";
    const lines = [
      "🌸 NEW ORDER — " + BRAND_NAME,
      "",
      "• Product: " + (p ? p.name : fd.get("productCustom")),
      "• Qty: " + qty,
      "• Amount: ₹" + (p ? p.price * qty : "—"),
      "",
      "👤 Name: " + name,
      "📞 Phone: " + phone,
      "📍 Address: " + fd.get("address"),
      "🗺️ City: " + fd.get("city"),
      "📮 Pincode: " + fd.get("pincode"),
      "📋 Notes: " + (fd.get("notes") || "—"),
      "",
      "Preferred contact: " + contact,
      "Please confirm availability, payment & delivery. Thank you! 🙏",
    ];
    const msg = lines.join("\n");

    const modal = document.getElementById("orderModal");
    const msgBox = document.getElementById("modalMsg");
    const waBtn = document.getElementById("btnOpenWa");
    const igBtn = document.getElementById("btnOpenIg");

    msgBox.textContent = msg;

    if (contact === "Instagram") {
      igBtn.style.display = "inline-flex";
      waBtn.textContent = "Also send on WhatsApp";
    } else {
      igBtn.style.display = "none";
      waBtn.textContent = "Send order on WhatsApp";
    }
    waBtn.onclick = () =>
      window.open("https://wa.me/" + OWNER_WHATSAPP + "?text=" + encodeURIComponent(msg), "_blank");
    igBtn.onclick = () => window.open(INSTAGRAM_URL + "?igsh=order", "_blank");

    modal.classList.add("show");
  });

  const modal = document.getElementById("orderModal");
  document.getElementById("btnCopy").addEventListener("click", () => {
    const msg = document.getElementById("modalMsg").textContent;
    navigator.clipboard.writeText(msg).then(() => {
      const b = document.getElementById("btnCopy");
      b.textContent = "Copied ✓";
      setTimeout(() => (b.textContent = "Copy message"), 1600);
    });
  });
  document.getElementById("modalClose").addEventListener("click", () => modal.classList.remove("show"));
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("show");
  });
}

/* -------- footer year -------- */
document.querySelectorAll("[data-year]").forEach((el) => {
  el.textContent = new Date().getFullYear();
});