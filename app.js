const reducedMotion =
  new URLSearchParams(location.search).get("reducedMotion") === "1" ||
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const track = document.querySelector(".hero-track");
const heroMedia = document.getElementById("hero-img");
const loader = document.getElementById("stage-loader");

function updateChrome() {
  const past = window.scrollY > (track?.offsetHeight || 0) - 80;
  document.body.classList.toggle("past-hero", past);
}

function wireUi() {
  document.querySelectorAll("[data-open]").forEach((btn) => {
    btn.addEventListener("click", () => {
      closeNav();
      document.getElementById(`dialog-${btn.getAttribute("data-open")}`)?.showModal();
    });
  });
}

function wireInquiry() {
  const form = document.getElementById("inquire-form");
  if (!form) return;

  form.querySelector("[data-close]")?.addEventListener("click", () => {
    form.closest("dialog").close();
  });

  form.addEventListener("submit", () => {
    const note = form.elements.note.value.trim();
    const email = form.elements.email.value.trim();
    const message = [
      "Hi Kosi Veda, I want to inquire about makhana.",
      note,
      email && `Email: ${email}`,
    ]
      .filter(Boolean)
      .join("\n\n");
    window.open(`https://wa.me/916201896196?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    form.reset();
  });
}

function closeNav() {
  document.body.classList.remove("nav-open");
  const toggle = document.getElementById("nav-toggle");
  if (toggle) toggle.setAttribute("aria-expanded", "false");
  if (toggle) toggle.setAttribute("aria-label", "Open menu");
}

function wireNav() {
  const toggle = document.getElementById("nav-toggle");
  const nav = document.getElementById("chrome-nav");
  if (!toggle || !nav) return;

  toggle.addEventListener("click", () => {
    const open = !document.body.classList.contains("nav-open");
    document.body.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeNav);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeNav();
  });

  window.addEventListener(
    "resize",
    () => {
      if (window.matchMedia("(min-width: 900px)").matches) closeNav();
    },
    { passive: true },
  );
}

function wireReveal() {
  const nodes = [...document.querySelectorAll(".reveal")];
  if (!nodes.length) return;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    nodes.forEach((el) => el.classList.add("is-in"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-in");
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -8% 0px", threshold: 0.12 },
  );

  nodes.forEach((el) => io.observe(el));
}

function wireVideos() {
  document.querySelectorAll("video.play-in-view").forEach((video) => {
    if (reducedMotion || !("IntersectionObserver" in window)) {
      video.controls = true;
      return;
    }
    new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return video.pause();
        video.play().catch(() => (video.controls = true));
      },
      { threshold: 0.25 },
    ).observe(video);
  });
}

async function boot() {
  wireUi();
  wireInquiry();
  wireNav();
  wireReveal();
  wireVideos();
  updateChrome();
  window.addEventListener("scroll", updateChrome, { passive: true });
  window.addEventListener("resize", updateChrome, { passive: true });

  const dismiss = () => loader?.classList.add("is-gone");
  setTimeout(dismiss, 700);

  if (heroMedia) {
    await Promise.race([
      new Promise((resolve) => {
        if (heroMedia.complete && heroMedia.naturalWidth > 0) return resolve();
        heroMedia.addEventListener("load", resolve, { once: true });
        heroMedia.addEventListener("error", resolve, { once: true });
      }),
      new Promise((resolve) => setTimeout(resolve, 1500)),
    ]);
  }
  dismiss();
}

boot();
