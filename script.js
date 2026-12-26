/* Aurelia Clinic — edit this config to rename the clinic or change contact details. */
const CLINIC = {
  name: "Aurelia Clinic",
  whatsappNumber: "923000000000", // Digits only, include country code (no +)
  phoneDisplay: "+92 300 000 0000",
  location: "Gulberg, Lahore", // Editable city/area (e.g. Hyderabad, Karachi, Lahore)
  hours: "Mon–Sat, 11:00 AM – 9:00 PM",
  address: "123 Main Boulevard, Gulberg, Lahore", // Placeholder — replace with real address
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=123%20Main%20Boulevard%2C%20Gulberg%2C%20Lahore"
};

const BOOKING_MESSAGE = "Hello, I'd like to book an appointment.";

const PAGE_TITLES = {
  home: "Dental & Skin Care",
  treatments: "Treatments",
  doctors: "Doctors & Clinic",
  results: "Results & FAQs",
  contact: "Contact & Booking"
};

function whatsappUrl(message) {
  const number = CLINIC.whatsappNumber.replace(/\D/g, "");
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function openWhatsApp(message) {
  const link = document.createElement("a");
  link.href = whatsappUrl(message);
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function applyClinicConfig() {
  document.querySelectorAll("[data-clinic-name]").forEach((el) => {
    el.textContent = CLINIC.name;
  });
  document.querySelectorAll("[data-clinic-hours]").forEach((el) => {
    el.textContent = CLINIC.hours;
  });
  document.querySelectorAll("[data-clinic-address]").forEach((el) => {
    el.textContent = CLINIC.address;
  });
  document.querySelectorAll("[data-clinic-phone]").forEach((el) => {
    el.textContent = CLINIC.phoneDisplay;
  });
  document.querySelectorAll("[data-clinic-location]").forEach((el) => {
    el.textContent = CLINIC.location;
  });
  document.querySelectorAll("[data-directions]").forEach((el) => {
    el.href = CLINIC.mapsUrl;
  });

  // Every "Book on WhatsApp" action uses the exact pre-filled appointment message.
  document.querySelectorAll("[data-whatsapp]").forEach((el) => {
    el.href = whatsappUrl(BOOKING_MESSAGE);
  });
}

function revealVisibleElements() {
  const activePage = document.querySelector(".page:not([hidden])");
  if (!activePage) return;
  activePage.querySelectorAll(".reveal:not(.is-visible)").forEach((el) => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight + 40 && rect.bottom > 0) {
      el.classList.add("is-visible");
    }
  });
}

function initScrollReveal() {
  if (!("IntersectionObserver" in window)) return;

  document.documentElement.classList.add("js-reveal");

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  window.addEventListener("scroll", revealVisibleElements, { passive: true });
  requestAnimationFrame(revealVisibleElements);
}

const floatingCta = document.querySelector(".floating-wa");

function updateFloatingCta() {
  if (!floatingCta) return;
  const activePage = document.querySelector(".page:not([hidden])");
  const lead = activePage ? activePage.querySelector(".hero, .page-hero") : null;
  // Show the sticky bar only after the hero/top section has scrolled past the header.
  const threshold = lead ? lead.getBoundingClientRect().bottom : 240;
  floatingCta.classList.toggle("is-visible", threshold <= 80);
}

function initFloatingCta() {
  if (!floatingCta) return;
  window.addEventListener("scroll", updateFloatingCta, { passive: true });
  window.addEventListener("resize", updateFloatingCta);
  requestAnimationFrame(updateFloatingCta);
}

function initRouter() {
  const routes = {
    "": "home",
    "#": "home",
    "#/": "home",
    "#/home": "home",
    "#top": "home",
    "#/treatments": "treatments",
    "#treatments": "treatments",
    "#/doctors": "doctors",
    "#doctors": "doctors",
    "#/results": "results",
    "#results": "results",
    "#/contact": "contact",
    "#contact": "contact",
    "#/booking": "contact",
    "#booking": "contact"
  };

  function currentRoute() {
    return routes[window.location.hash.toLowerCase()] || "home";
  }

  function render() {
    const route = currentRoute();
    document.querySelectorAll(".page").forEach((page) => {
      page.hidden = page.dataset.page !== route;
    });
    document.querySelectorAll("[data-nav]").forEach((link) => {
      if (link.dataset.nav === route) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
    document.title = `${CLINIC.name} — ${PAGE_TITLES[route]}`;
    closeMenu();

    // Jump to top instantly on navigation, without smooth-scroll lag.
    document.documentElement.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    requestAnimationFrame(() => {
      document.documentElement.style.scrollBehavior = "";
      revealVisibleElements();
      updateFloatingCta();
    });
  }

  window.addEventListener("hashchange", render);

  // Always open on Home when first loaded without a route/hash.
  if (!window.location.hash) {
    window.location.hash = "#/";
  } else {
    render();
  }
}

const toggle = document.getElementById("menu-toggle");
const drawer = document.getElementById("mobile-drawer");
const backdrop = document.getElementById("drawer-backdrop");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  drawer.hidden = !open;
  backdrop.hidden = !open;
}

function closeMenu() {
  if (drawer && !drawer.hidden) setMenu(false);
}

function initMobileMenu() {
  toggle.addEventListener("click", () => {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  backdrop.addEventListener("click", () => {
    setMenu(false);
    toggle.focus();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", (event) => {
    if (event.matches) setMenu(false);
  });
}

function initTreatmentFilters() {
  const buttons = [...document.querySelectorAll("[data-filter]")];
  const cards = [...document.querySelectorAll("#treatment-menu .detail-card")];
  const count = document.getElementById("filter-count");
  if (!buttons.length || !cards.length) return;

  function activate(button) {
    const filter = button.dataset.filter;
    buttons.forEach((b) => {
      const selected = b === button;
      b.setAttribute("aria-selected", String(selected));
      b.setAttribute("tabindex", selected ? "0" : "-1");
    });
    let shown = 0;
    cards.forEach((card) => {
      const visible = filter === "all" || card.dataset.category === filter;
      card.hidden = !visible;
      if (visible) {
        shown++;
        card.classList.add("is-visible");
      }
    });
    count.textContent = `Showing ${shown} treatment${shown === 1 ? "" : "s"}`;
  }

  buttons.forEach((button, index) => {
    button.addEventListener("click", () => activate(button));
    button.addEventListener("keydown", (event) => {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const next = (index + (event.key === "ArrowRight" ? 1 : -1) + buttons.length) % buttons.length;
      buttons[next].focus();
      activate(buttons[next]);
    });
  });
}

function initFaqAccordion() {
  const triggers = [...document.querySelectorAll(".faq-trigger")];
  triggers.forEach((button) => {
    button.addEventListener("click", () => {
      const wasOpen = button.getAttribute("aria-expanded") === "true";
      triggers.forEach((other) => {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });
      if (!wasOpen) {
        button.setAttribute("aria-expanded", "true");
        document.getElementById(button.getAttribute("aria-controls")).hidden = false;
      }
    });
  });
}

function initComparisons() {
  document.querySelectorAll("[data-comparison]").forEach((stage) => {
    const range = stage.parentElement.querySelector(".compare-range");
    const before = stage.querySelector(".compare-before-wrap");
    const handle = stage.querySelector(".compare-handle");
    if (!range || !before) return;

    function update(value) {
      const clamped = Math.min(90, Math.max(10, Number(value)));
      range.value = String(clamped);
      before.style.width = `${clamped}%`;
      if (handle) handle.style.left = `${clamped}%`;
    }

    function fromPointer(event) {
      const rect = stage.getBoundingClientRect();
      update(((event.clientX - rect.left) / rect.width) * 100);
    }

    range.addEventListener("input", () => update(range.value));
    stage.addEventListener("pointerdown", (event) => {
      stage.setPointerCapture(event.pointerId);
      fromPointer(event);
    });
    stage.addEventListener("pointermove", (event) => {
      if (stage.hasPointerCapture(event.pointerId)) fromPointer(event);
    });
    update(range.value);
  });
}

function initBookingForm() {
  const form = document.getElementById("booking-form");
  const errorEl = document.getElementById("form-error");
  const statusEl = document.getElementById("form-status");
  if (!form) return;

  function showError(message, focusTarget) {
    errorEl.textContent = message;
    errorEl.hidden = false;
    if (focusTarget) focusTarget.focus();
  }

  function clearError() {
    errorEl.textContent = "";
    errorEl.hidden = true;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    clearError();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const treatment = String(data.get("treatment") || "").trim();
    const day = String(data.get("day") || "").trim();
    const time = String(data.get("time") || "").trim();
    const notes = String(data.get("notes") || "").trim();

    if (!name) return showError("Please enter your name.", form.elements.name);
    if (!treatment) return showError("Please select a treatment.", form.elements.treatment[0]);
    if (!day) return showError("Please choose a preferred day.", form.elements.day[0]);
    if (!time) return showError("Please choose a preferred time.", form.elements.time[0]);

    const lines = [
      BOOKING_MESSAGE,
      "",
      `Name: ${name}`,
      `Treatment: ${treatment}`,
      `Preferred Time: ${day}, ${time}`
    ];
    if (notes) lines.push(`Phone / Notes: ${notes}`);

    statusEl.textContent = "Opening WhatsApp with your details ready to send…";
    openWhatsApp(lines.join("\n"));
  });

  form.addEventListener("change", clearError);
  form.addEventListener("input", clearError);
}

/* Clean, styled fallback if a photo fails to load (e.g. offline). */
const PHOTO_FALLBACK_MARKUP =
  '<div class="photo-fallback" aria-hidden="true">' +
  '<svg viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' +
  '<rect x="6" y="8" width="36" height="30" rx="4"/>' +
  '<circle cx="18" cy="19" r="3"/>' +
  '<path d="m10 33 9-8 6 5 5-4 8 7"/>' +
  '</svg>' +
  '<span>Aurelia Clinic</span>' +
  '</div>';

function showPhotoFallback(img) {
  const frame = img.closest(".media-frame, .compare-stage");
  if (!frame) {
    img.style.visibility = "hidden";
    return;
  }
  if (frame.querySelector(".photo-fallback")) return;
  img.hidden = true;
  frame.insertAdjacentHTML("beforeend", PHOTO_FALLBACK_MARKUP);
}

function initImageFallbacks() {
  document.querySelectorAll(".hero-bg, .media-frame img, .compare-stage img").forEach((img) => {
    img.addEventListener("error", () => showPhotoFallback(img));
    if (img.complete && img.naturalWidth === 0) showPhotoFallback(img);
  });
}

document.getElementById("year").textContent = String(new Date().getFullYear());
applyClinicConfig();
initImageFallbacks();
initMobileMenu();
initTreatmentFilters();
initFaqAccordion();
initComparisons();
initBookingForm();
initScrollReveal();
initFloatingCta();
initRouter();
