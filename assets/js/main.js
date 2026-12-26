function updateJakartaClock() {
  const clockEl = document.getElementById("jakarta-time");
  if (!clockEl) return;

  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Jakarta",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });

  const formatted = formatter.format(new Date()).replace(":", ".");
  clockEl.textContent = `${formatted} WIB in Jakarta`;
}

function copyTextFallback(text) {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  document.execCommand("copy");
  document.body.removeChild(textarea);
}

function initCopyButtons() {
  const buttons = document.querySelectorAll(".copy-btn");
  buttons.forEach((btn) => {
    const label = btn.querySelector(".copy-label");
    let resetTimer = null;

    btn.addEventListener("click", async (event) => {
      event.preventDefault();
      event.stopPropagation();

      const value = btn.getAttribute("data-copy");
      if (!value) return;

      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(value);
        } else {
          copyTextFallback(value);
        }
      } catch {
        copyTextFallback(value);
      }

      if (label) label.textContent = "Copied";
      btn.classList.add("is-copied");

      window.clearTimeout(resetTimer);
      resetTimer = window.setTimeout(() => {
        if (label) label.textContent = "Copy";
        btn.classList.remove("is-copied");
      }, 1800);
    });
  });
}

const testimonials = [
  {
    quote:
      "Arfi is highly proficient with design tools, has a great eye for detail, and consistently aims to deliver his best work. He is always eager to learn new tools and techniques and regularly brings fresh, innovative ideas to projects.",
    name: "Hency Soni",
    role: "Founder, Pixeldesk Studio",
    initials: "HS",
    avatar: "./assets/images/testimonial-avatar/Hency.png",
  },
  {
    quote:
      "Arfi has been an incredible guy to work with and is extremely passionate about web design. We worked together for a year and I highly recommend him for your next project.",
    name: "Deepansh Madhwani",
    role: "Founder, Versy Templates",
    initials: "DM",
    avatar: "./assets/images/testimonial-avatar/Deepansh.png",
  },
  {
    quote:
      "Arfi Maulana is a highly dedicated and skilled professional. During our time together at the last office we work together, I was continually impressed by their strong work ethic and ability to handle complex projects smoothly. The best colleague and a great asset to any team.",
    name: "Ali Husni",
    role: "Product Designer, Designme",
    initials: "AH",
    avatar: "./assets/images/testimonial-avatar/Ali.png",
  },
  {
    quote:
      "During our three years of working together, he was one of my favorite designers. He communicates well in English and is quick to understand every client's brief. I can confidently say that all the clients he worked with were satisfied.",
    name: "Salwa",
    role: "Project Manager, Pickolab Studio",
    initials: "S",
    avatar: "./assets/images/testimonial-avatar/Salwa.png",
  },
];

function initTestimonials() {
  const card = document.getElementById("testimonial-display");
  const quoteEl = document.getElementById("testimonial-quote");
  const avatarEl = document.getElementById("testimonial-avatar");
  const nameEl = document.getElementById("testimonial-name");
  const roleEl = document.getElementById("testimonial-role");
  const prevBtn = document.getElementById("testimonial-prev");
  const nextBtn = document.getElementById("testimonial-next");

  if (!card || !quoteEl || !avatarEl || !nameEl || !roleEl || !prevBtn || !nextBtn) {
    return;
  }

  let currentIndex = 0;
  const hasMultiple = testimonials.length > 1;
  prevBtn.disabled = !hasMultiple;
  nextBtn.disabled = !hasMultiple;

  function renderTestimonial(index) {
    const item = testimonials[index];
    card.classList.add("is-switching");

    window.setTimeout(() => {
      quoteEl.textContent = item.quote;
      nameEl.textContent = item.name;
      roleEl.textContent = item.role;

      if (item.avatar) {
        avatarEl.innerHTML = `<img src="${item.avatar}" alt="${item.name}" width="28" height="28" />`;
        avatarEl.removeAttribute("aria-hidden");
      } else {
        avatarEl.textContent = item.initials;
        avatarEl.setAttribute("aria-hidden", "true");
      }

      card.classList.remove("is-switching");
    }, 140);
  }

  prevBtn.addEventListener("click", () => {
    if (!hasMultiple) return;
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    renderTestimonial(currentIndex);
  });

  nextBtn.addEventListener("click", () => {
    if (!hasMultiple) return;
    currentIndex = (currentIndex + 1) % testimonials.length;
    renderTestimonial(currentIndex);
  });
}

function initExplorations() {
  const track = document.getElementById("explorations-track");
  const viewport = track ? track.closest(".explorations-viewport") : null;
  const prevBtn = document.getElementById("exploration-prev");
  const nextBtn = document.getElementById("exploration-next");

  if (!track || !viewport || !prevBtn || !nextBtn) return;

  const realCards = Array.from(track.querySelectorAll(".exploration-card"));
  const totalReal = realCards.length;
  if (totalReal === 0) return;

  if (totalReal === 1) {
    prevBtn.disabled = true;
    nextBtn.disabled = true;
    return;
  }

  // Clone last card to start and first card to end for seamless infinite looping
  const firstClone = realCards[0].cloneNode(true);
  const lastClone = realCards[totalReal - 1].cloneNode(true);
  firstClone.classList.remove("is-active");
  lastClone.classList.remove("is-active");
  firstClone.setAttribute("aria-hidden", "true");
  lastClone.setAttribute("aria-hidden", "true");
  firstClone.dataset.clone = "true";
  lastClone.dataset.clone = "true";

  track.insertBefore(lastClone, realCards[0]);
  track.appendChild(firstClone);

  const allCards = Array.from(track.querySelectorAll(".exploration-card"));

  // Index 1 corresponds to real card 0 (with last card peeking left & card 2 peeking right)
  let currentIndex = 1;
  let isTransitioning = false;
  let wheelDeltaX = 0;
  let wheelLocked = false;
  let wheelResetTimer = null;
  let touchStartX = 0;
  let touchStartY = 0;

  prevBtn.disabled = false;
  nextBtn.disabled = false;

  function getMetrics() {
    const gap = parseFloat(window.getComputedStyle(track).gap) || 0;
    const cardWidth = allCards[0].getBoundingClientRect().width;
    return { gap, cardWidth };
  }

  function getOffset(index) {
    const { gap, cardWidth } = getMetrics();
    return -(index * (cardWidth + gap));
  }

  function setActiveClasses() {
    allCards.forEach((card, index) => {
      card.classList.toggle("is-active", index === currentIndex);
    });
  }

  function setTrackTransform(offset, instant = false) {
    if (instant) {
      const prevTransition = track.style.transition;
      track.style.transition = "none";
      track.style.transform = `translateX(${offset}px)`;
      track.getBoundingClientRect();
      track.style.transition = prevTransition;
    } else {
      track.style.transform = `translateX(${offset}px)`;
    }
  }

  function goToIndex(nextIndex, instant = false) {
    currentIndex = nextIndex;
    setActiveClasses();
    if (!instant) {
      isTransitioning = true;
    }
    setTrackTransform(getOffset(currentIndex), instant);
  }

  function normalizeLoop() {
    if (currentIndex === 0) {
      goToIndex(totalReal, true);
    } else if (currentIndex === totalReal + 1) {
      goToIndex(1, true);
    }
  }

  track.addEventListener("transitionend", (event) => {
    if (event.target !== track || event.propertyName !== "transform") return;
    isTransitioning = false;
    normalizeLoop();
  });

  // Two-finger trackpad / horizontal wheel gesture swipe
  viewport.addEventListener(
    "wheel",
    (event) => {
      if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
      event.preventDefault();

      window.clearTimeout(wheelResetTimer);
      wheelResetTimer = window.setTimeout(() => {
        wheelDeltaX = 0;
        wheelLocked = false;
      }, 180);

      if (wheelLocked || isTransitioning) return;

      wheelDeltaX += event.deltaX;
      if (Math.abs(wheelDeltaX) >= 35) {
        wheelLocked = true;
        if (wheelDeltaX > 0) {
          goToIndex(currentIndex + 1);
        } else {
          goToIndex(currentIndex - 1);
        }
        wheelDeltaX = 0;
      }
    },
    { passive: false }
  );

  // Touch swipe gesture for mobile/tablet
  viewport.addEventListener(
    "touchstart",
    (event) => {
      if (event.touches.length !== 1) return;
      touchStartX = event.touches[0].clientX;
      touchStartY = event.touches[0].clientY;
    },
    { passive: true }
  );

  viewport.addEventListener(
    "touchend",
    (event) => {
      if (isTransitioning || event.changedTouches.length !== 1) return;
      const dx = event.changedTouches[0].clientX - touchStartX;
      const dy = event.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) <= Math.abs(dy) || Math.abs(dx) < 40) return;

      if (dx < 0) {
        goToIndex(currentIndex + 1);
      } else {
        goToIndex(currentIndex - 1);
      }
    },
    { passive: true }
  );

  prevBtn.addEventListener("click", () => {
    if (isTransitioning) return;
    goToIndex(currentIndex - 1);
  });

  nextBtn.addEventListener("click", () => {
    if (isTransitioning) return;
    goToIndex(currentIndex + 1);
  });

  // Extract clean image data for image-only lightbox preview
  const items = realCards.map((card) => {
    const img = card.querySelector("img");
    return {
      src: img ? img.getAttribute("src") : "",
      alt: img ? img.getAttribute("alt") : "",
    };
  });

  // Lightbox elements (image only)
  const lightbox = document.getElementById("exploration-lightbox");
  const lightboxImg = document.getElementById("lightbox-image");
  const lightboxCloseBtn = document.getElementById("lightbox-close");
  let lightboxIndex = 0;
  let lastFocusedEl = null;

  function renderLightbox(index) {
    if (!lightbox || !lightboxImg) return;
    lightboxIndex = (index + totalReal) % totalReal;
    const item = items[lightboxIndex];
    lightboxImg.src = item.src;
    lightboxImg.alt = item.alt;
  }

  function openLightbox(realIdx) {
    if (!lightbox) return;
    lastFocusedEl = document.activeElement;
    renderLightbox(realIdx);
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-lightbox-open");
    if (lightboxCloseBtn) lightboxCloseBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || !lightbox.classList.contains("is-open")) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("is-lightbox-open");
    // Keep carousel aligned with the last viewed image
    goToIndex(lightboxIndex + 1, true);
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  if (lightbox) {
    lightbox.querySelectorAll("[data-lightbox-close]").forEach((el) => {
      el.addEventListener("click", closeLightbox);
    });

    document.addEventListener("keydown", (event) => {
      if (!lightbox.classList.contains("is-open")) return;
      if (event.key === "Escape") {
        closeLightbox();
      } else if (event.key === "ArrowLeft") {
        renderLightbox(lightboxIndex - 1);
      } else if (event.key === "ArrowRight") {
        renderLightbox(lightboxIndex + 1);
      }
    });
  }

  allCards.forEach((card, index) => {
    const media = card.querySelector(".exploration-media");

    card.addEventListener("click", (event) => {
      if (isTransitioning) return;

      if (index !== currentIndex) {
        goToIndex(index);
        return;
      }

      if (media && media.contains(event.target)) {
        const realIdx = (currentIndex - 1 + totalReal) % totalReal;
        openLightbox(realIdx);
      }
    });
  });

  window.addEventListener("resize", () => {
    isTransitioning = false;
    normalizeLoop();
    setTrackTransform(getOffset(currentIndex), true);
  });

  goToIndex(currentIndex, true);
}

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  updateJakartaClock();
  window.setInterval(updateJakartaClock, 15000);
  initCopyButtons();
  initTestimonials();
  initExplorations();
});
