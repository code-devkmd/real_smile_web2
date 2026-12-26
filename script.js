(() => {
  const button = document.querySelector("#menu");
  const nav = document.querySelector("#links");

  if (button && nav) {
    button.addEventListener("click", () => {
      const open = button.getAttribute("aria-expanded") === "true";
      button.setAttribute("aria-expanded", String(!open));
      button.setAttribute("aria-label", open ? "Open menu" : "Close menu");
      nav.classList.toggle("open", !open);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open menu");
        nav.classList.remove("open");
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        button.setAttribute("aria-expanded", "false");
        button.setAttribute("aria-label", "Open menu");
        nav.classList.remove("open");
        button.focus();
      }
    });
  }

  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  const items = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if ("IntersectionObserver" in window && !reduceMotion) {
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          current.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -30px 0px" });
    items.forEach((item) => observer.observe(item));
  } else {
    items.forEach((item) => item.classList.add("visible"));
  }

  // Booking form -> WhatsApp
  const form = document.querySelector("#bookForm");
  const date = document.querySelector("#date");
  const now = new Date();
  date.min = new Date(now - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const day = data.get("date").split("-").reverse().join("/");
    const text = `Hello, I am ${data.get("name").trim()}. I would like an appointment for ${data.get("treatment")} on ${day} (${data.get("time").toLowerCase()}).`;
    window.open("https://wa.me/917002502317?text=" + encodeURIComponent(text), "_blank", "noopener");
  });

  // Gallery viewer
  const viewer = document.querySelector("#viewer");
  const viewerImg = document.querySelector("#viewer-img");
  document.querySelectorAll(".zoom").forEach((zoom) => {
    zoom.addEventListener("click", () => {
      const img = zoom.querySelector("img");
      viewerImg.src = img.src;
      viewerImg.alt = img.alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener("click", (event) => {
    if (event.target !== viewerImg) viewer.close();
  });

  // Back to top, and highlight the current section in the menu
  const toTop = document.querySelector("#top-btn");
  const links = [...document.querySelectorAll("#links a")];
  const onScroll = () => {
    toTop.classList.toggle("show", window.scrollY > 600);
    let current = "";
    links.forEach((link) => {
      const section = document.querySelector(link.getAttribute("href"));
      if (section.getBoundingClientRect().top <= 140) current = link.hash;
    });
    links.forEach((link) => link.classList.toggle("active", link.hash === current));
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  toTop.addEventListener("click", () => window.scrollTo({ top: 0 }));
  onScroll();
})();
