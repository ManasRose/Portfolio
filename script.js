/* ─────────────────────────────────────────────
   MANAS ROSE — PORTFOLIO SCRIPTS
   Handles: Nav scroll, mobile menu, reveal
   animations, counter animation, smooth UX
   ───────────────────────────────────────────── */

// ── Utility: Wait for DOM ──
document.addEventListener("DOMContentLoaded", () => {
  // ── 1. NAV: Scroll shadow ──
  const nav = document.getElementById("nav");
  const onScroll = () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // ── 2. HAMBURGER / MOBILE MENU ──
  const hamburger = document.getElementById("hamburger");
  const mobileMenu = document.getElementById("mobileMenu");
  const mobileLinks = document.querySelectorAll(".mobile-link");

  const toggleMenu = (open) => {
    hamburger.classList.toggle("open", open);
    mobileMenu.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  };

  hamburger.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.contains("open");
    toggleMenu(!isOpen);
  });

  mobileLinks.forEach((link) => {
    link.addEventListener("click", () => toggleMenu(false));
  });

  // ── 3. REVEAL ON SCROLL (IntersectionObserver) ──
  const revealEls = document.querySelectorAll(".reveal");

  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    },
  );

  revealEls.forEach((el) => revealObserver.observe(el));

  // ── 4. COUNTER ANIMATION (Hero stats) ──
  const counters = document.querySelectorAll(".stat-num[data-target]");

  const animateCounter = (el) => {
    const target = parseInt(el.dataset.target, 10);
    const duration = 1800;
    const startTime = performance.now();

    const ease = (t) => (t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t);

    const step = (currentTime) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const val = Math.floor(ease(progress) * target);
      el.textContent = val.toLocaleString();
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = target.toLocaleString();
    };

    requestAnimationFrame(step);
  };

  const counterObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 },
  );

  counters.forEach((el) => counterObserver.observe(el));

  // ── 5. ACTIVE NAV LINK (highlight current section) ──
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-links a");

  const sectionObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const id = entry.target.getAttribute("id");
          navLinks.forEach((link) => {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === `#${id}`,
            );
          });
        }
      });
    },
    { threshold: 0.4 },
  );

  sections.forEach((s) => sectionObserver.observe(s));

  // ── 6. SMOOTH CURSOR TRAIL (subtle luxury effect) ──
  let mouseX = 0,
    mouseY = 0;
  let trailX = 0,
    trailY = 0;

  const trail = document.createElement("div");
  trail.style.cssText = `
    position: fixed;
    width: 6px; height: 6px;
    background: rgba(201, 168, 76, 0.5);
    border-radius: 50%;
    pointer-events: none;
    z-index: 9998;
    transition: opacity 0.3s;
    transform: translate(-50%, -50%);
  `;
  document.body.appendChild(trail);

  // Only show on non-touch devices
  const isTouchDevice = () =>
    "ontouchstart" in window || navigator.maxTouchPoints > 0;

  if (!isTouchDevice()) {
    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    const animateTrail = () => {
      trailX += (mouseX - trailX) * 0.14;
      trailY += (mouseY - trailY) * 0.14;
      trail.style.left = `${trailX}px`;
      trail.style.top = `${trailY}px`;
      requestAnimationFrame(animateTrail);
    };
    animateTrail();

    document.addEventListener("mouseleave", () => {
      trail.style.opacity = "0";
    });
    document.addEventListener("mouseenter", () => {
      trail.style.opacity = "1";
    });
  } else {
    trail.style.display = "none";
  }

  // ── 7. PROJECT CARDS: Magnetic tilt effect ──
  const projectCards = document.querySelectorAll(".project-card");

  projectCards.forEach((card) => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      card.style.transform = `
        translateY(-4px)
        perspective(600px)
        rotateY(${x * 6}deg)
        rotateX(${-y * 6}deg)
      `;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // ── 8. SKILL PILLS: Staggered hover shimmer ──
  const skillGroups = document.querySelectorAll(".skill-group");
  skillGroups.forEach((group) => {
    const pills = group.querySelectorAll(".skill-pills span");
    group.addEventListener("mouseenter", () => {
      pills.forEach((pill, i) => {
        setTimeout(() => pill.classList.add("lit"), i * 40);
      });
    });
    group.addEventListener("mouseleave", () => {
      pills.forEach((pill) => pill.classList.remove("lit"));
    });
  });

  // ── 9. FOOTER: Current year auto-update ──
  const yearEls = document.querySelectorAll("[data-year]");
  yearEls.forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  // ── 10. SCROLL PROGRESS BAR ──
  const progressBar = document.createElement("div");
  progressBar.style.cssText = `
    position: fixed;
    top: 0; left: 0;
    height: 2px;
    background: linear-gradient(to right, #c9a84c, #e2c47a);
    z-index: 9999;
    width: 0%;
    transition: width 0.1s linear;
    pointer-events: none;
  `;
  document.body.appendChild(progressBar);

  window.addEventListener(
    "scroll",
    () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = `${pct}%`;
    },
    { passive: true },
  );
});
