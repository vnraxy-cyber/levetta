const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "×" : "☰";
});

document.querySelectorAll(".nav a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Soft fade-up as sections scroll into view
const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  document.documentElement.classList.add("js");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );
  revealItems.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 90}ms`;
    observer.observe(el);
  });
}

// Hero photo slideshow (crossfade)
const heroSlides = document.querySelectorAll(".arch-frame.slides img");
if (heroSlides.length > 1) {
  let hi = 0;
  setInterval(() => {
    heroSlides[hi].classList.remove("active");
    hi = (hi + 1) % heroSlides.length;
    heroSlides[hi].classList.add("active");
  }, 4500);
}

// Gallery carousel: arrows, dots, autoplay (pauses on hover/touch)
const track = document.getElementById("galleryTrack");
if (track) {
  const cards = [...track.children];
  const dots = document.getElementById("galleryDots");
  let idx = 0, timer;
  const go = (i) => {
    idx = (i + cards.length) % cards.length;
    track.scrollTo({ left: cards[idx].offsetLeft - (track.clientWidth - cards[idx].offsetWidth) / 2, behavior: "smooth" });
  };
  cards.forEach((_, i) => {
    const b = document.createElement("button");
    b.addEventListener("click", () => { go(i); restart(); });
    dots.appendChild(b);
  });
  const mark = () => {
    const center = track.scrollLeft + track.clientWidth / 2;
    let best = 0, d = Infinity;
    cards.forEach((c, i) => {
      const dist = Math.abs(c.offsetLeft + c.offsetWidth / 2 - center);
      if (dist < d) { d = dist; best = i; }
    });
    idx = best;
    [...dots.children].forEach((b, i) => b.classList.toggle("on", i === best));
  };
  track.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
  document.querySelector(".car-btn.prev").addEventListener("click", () => { go(idx - 1); restart(); });
  document.querySelector(".car-btn.next").addEventListener("click", () => { go(idx + 1); restart(); });
  const start = () => { timer = setInterval(() => go(idx + 1), 3500); };
  const stop = () => clearInterval(timer);
  const restart = () => { stop(); start(); };
  ["mouseenter", "touchstart"].forEach((e) => track.addEventListener(e, stop, { passive: true }));
  ["mouseleave", "touchend"].forEach((e) => track.addEventListener(e, start, { passive: true }));
  mark(); start();
}
