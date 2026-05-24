const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".menu-toggle");
const form = document.querySelector(".contact-form");
const note = document.querySelector(".form-note");
const revealItems = document.querySelectorAll(
  ".section-heading, .service-card, .split-copy, .feature-image, .stats div, .gallery-grid img, .contact-copy, .contact-form"
);

revealItems.forEach((item, index) => {
  item.classList.add("reveal");
  item.style.setProperty("--reveal-delay", `${Math.min(index % 4, 3) * 90}ms`);
});

const revealVisibleItems = () => {
  const viewportHeight = document.documentElement.clientHeight || window.innerHeight;

  revealItems.forEach((item) => {
    if (item.classList.contains("is-visible")) {
      return;
    }

    const box = item.getBoundingClientRect();
    if (box.top < viewportHeight * 0.92 && box.bottom > 0) {
      item.classList.add("is-visible");
    }
  });
};

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) {
        return;
      }

      entry.target.classList.add("is-visible");
      revealObserver.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: "0px 0px -8% 0px" });

  revealItems.forEach((item) => revealObserver.observe(item));
} else {
  revealVisibleItems();
}

const updateHeaderState = () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 24);
};

updateHeaderState();
revealVisibleItems();
window.addEventListener("scroll", updateHeaderState, { passive: true });
window.addEventListener("scroll", revealVisibleItems, { passive: true });
window.addEventListener("resize", revealVisibleItems);

menuButton?.addEventListener("click", () => {
  const isOpen = header.classList.toggle("is-open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

document.querySelectorAll(".site-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    header.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
  });
});

form?.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = new FormData(form);
  const name = String(data.get("name") || "").trim();
  const phone = String(data.get("phone") || "").trim();
  const message = String(data.get("message") || "").trim();

  if (!phone) {
    note.textContent = "Оставьте телефон, чтобы мастер мог связаться с вами.";
    return;
  }

  const text = [
    "Заявка в Крутящий Момент",
    name ? `Имя: ${name}` : "",
    `Телефон: ${phone}`,
    message ? `Описание: ${message}` : "",
  ].filter(Boolean).join("\n");

  note.textContent = "Заявка подготовлена. Позвоните нам или отправьте текст мастеру.";

  if (navigator.clipboard?.writeText) {
    navigator.clipboard.writeText(text).catch(() => {});
  }
});
