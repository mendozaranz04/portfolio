// Footer year
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 3D Profile Flip Card
const profileFlipCard = document.getElementById("profileFlipCard");
if (profileFlipCard) {
  const toggleFlip = () => {
    const flipped = profileFlipCard.classList.toggle("is-flipped");
    profileFlipCard.setAttribute("aria-pressed", String(flipped));
  };

  profileFlipCard.addEventListener("click", toggleFlip);
  profileFlipCard.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      toggleFlip();
    }
  });
}

// Mobile menu toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

// Scroll progress bar & active nav link (rAF-throttled)
const scrollProgress = document.getElementById("scrollProgress");
const sections = document.querySelectorAll(".section-observer");
const navLinkItems = document.querySelectorAll(".nav-link");
let scrollTicking = false;

function updateScrollUI() {
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  if (scrollProgress) {
    scrollProgress.style.width = `${pct}%`;
  }

  let currentId = "";
  sections.forEach((sec) => {
    const top = sec.offsetTop - 140;
    if (window.scrollY >= top) {
      currentId = sec.id;
    }
  });

  navLinkItems.forEach((link) => {
    link.classList.toggle("active", Boolean(currentId) && link.getAttribute("href") === `#${currentId}`);
  });
  scrollTicking = false;
}

window.addEventListener("scroll", () => {
  if (!scrollTicking) {
    scrollTicking = true;
    requestAnimationFrame(updateScrollUI);
  }
}, { passive: true });

// Scroll reveal animation
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => revealObserver.observe(el));

// Project filtering
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    projectCards.forEach((card) => {
      const match = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("hidden", !match);
    });
  });
});

// Toast helper
const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

// Copy email button
const copyEmailBtn = document.getElementById("copyEmailBtn");
copyEmailBtn?.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText("mendozaranz04@gmail.com");
    showToast("Email copied: mendozaranz04@gmail.com");
  } catch {
    showToast("Email: mendozaranz04@gmail.com");
  }
});

// Contact form (opens mail client with pre-filled details)
const contactForm = document.getElementById("contactForm");
const formNote = document.getElementById("formNote");

contactForm?.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:mendozaranz04@gmail.com?subject=${subject}&body=${body}`;

  if (formNote) {
    formNote.textContent = "Opening your email client with your message...";
  }
  showToast("Ready to send via your email app!");
  contactForm.reset();
});

// Upgraded Interactive Neural Constellation canvas in hero (60fps optimized)
const canvas = document.getElementById("neuralCanvas");
if (canvas) {
  const ctx = canvas.getContext("2d", { alpha: true });
  let width = 0;
  let height = 0;
  let lastResizeWidth = 0;
  let lastResizeHeight = 0;
  let nodes = [];
  let pulses = [];
  let isVisible = true;
  let rafId = null;
  let lastTime = 0;
  const mouse = { x: -999, y: -999, active: false };
  const isCoarsePointer = window.matchMedia("(pointer: coarse)").matches;

  const MAX_DIST = 145;
  const MAX_DIST_SQ = MAX_DIST * MAX_DIST;
  const MOUSE_DIST = 190;
  const MOUSE_DIST_SQ = MOUSE_DIST * MOUSE_DIST;

  function createNodes(count) {
    return Array.from({ length: count }, (_, idx) => {
      const depth = 0.65 + Math.random() * 0.6;
      const isEmerald = idx % 3 === 0;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.5 * depth,
        vy: (Math.random() - 0.5) * 0.5 * depth,
        r: (Math.random() * 1.6 + 1.3) * depth,
        depth,
        color: isEmerald ? "16, 240, 160" : "56, 232, 255",
        energy: 0,
      };
    });
  }

  function resize(force = false) {
    const newWidth = canvas.offsetWidth || window.innerWidth;
    const newHeight = canvas.offsetHeight || window.innerHeight;

    // Ignore mobile address-bar height jitters during vertical scrolling
    if (
      !force &&
      lastResizeWidth > 0 &&
      Math.abs(newWidth - lastResizeWidth) < 2 &&
      Math.abs(newHeight - lastResizeHeight) < 150
    ) {
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const prevWidth = width || newWidth;
    const prevHeight = height || newHeight;
    width = lastResizeWidth = newWidth;
    height = lastResizeHeight = newHeight;

    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const targetCount = Math.min(58, Math.max(24, Math.floor((width * height) / 19000)));
    if (nodes.length === 0) {
      nodes = createNodes(targetCount);
    } else {
      // Smoothly rescale existing nodes instead of resetting them
      const sx = width / prevWidth;
      const sy = height / prevHeight;
      for (let i = 0; i < nodes.length; i++) {
        nodes[i].x *= sx;
        nodes[i].y *= sy;
      }
      if (nodes.length < targetCount) {
        nodes.push(...createNodes(targetCount - nodes.length));
      } else if (nodes.length > targetCount) {
        nodes.length = targetCount;
      }
    }
  }

  function spawnPulse(x, y) {
    if (pulses.length > 5) pulses.shift();
    pulses.push({ x, y, r: 8, maxR: 280, alpha: 0.7 });
  }

  function draw(now) {
    if (!isVisible || document.hidden) {
      rafId = null;
      return;
    }

    const dt = lastTime ? Math.min((now - lastTime) / 16.67, 1.5) : 1;
    lastTime = now;

    ctx.clearRect(0, 0, width, height);

    // Update & draw expanding click ripples
    for (let p = pulses.length - 1; p >= 0; p--) {
      const pulse = pulses[p];
      pulse.r += 5 * dt;
      pulse.alpha = 0.65 * (1 - pulse.r / pulse.maxR);
      if (pulse.r >= pulse.maxR) {
        pulses.splice(p, 1);
        continue;
      }
      ctx.beginPath();
      ctx.arc(pulse.x, pulse.y, pulse.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(16, 240, 160, ${pulse.alpha.toFixed(3)})`;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    }

    // Move nodes & apply subtle cursor pull
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      a.x += a.vx * dt;
      a.y += a.vy * dt;

      if (a.x < -10) a.x = width + 10;
      else if (a.x > width + 10) a.x = -10;
      if (a.y < -10) a.y = height + 10;
      else if (a.y > height + 10) a.y = -10;

      a.energy *= 0.94;

      if (mouse.active) {
        const mdx = mouse.x - a.x;
        const mdy = mouse.y - a.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < MOUSE_DIST_SQ && mDistSq > 16) {
          const pull = (1 - mDistSq / MOUSE_DIST_SQ) * 0.015 * a.depth * dt;
          a.x += mdx * pull;
          a.y += mdy * pull;
        }
      }

      // Light up nodes hit by a pulse ring
      for (let p = 0; p < pulses.length; p++) {
        const pulse = pulses[p];
        const pdx = a.x - pulse.x;
        const pdy = a.y - pulse.y;
        const dSq = pdx * pdx + pdy * pdy;
        const bandMin = pulse.r - 22;
        const bandMax = pulse.r + 22;
        if (dSq > bandMin * bandMin && dSq < bandMax * bandMax) {
          a.energy = 1;
        }
      }
    }

    // Draw connecting mesh lines
    ctx.lineWidth = 1.1;
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distSq = dx * dx + dy * dy;
        if (distSq < MAX_DIST_SQ) {
          const factor = 1 - distSq / MAX_DIST_SQ;
          const boost = Math.max(a.energy, b.energy) * 0.35;
          const alpha = Math.min(0.6, factor * 0.24 + boost * factor);
          const color = boost > 0.08 ? "16, 240, 160" : "56, 232, 255";
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.strokeStyle = `rgba(${color}, ${alpha.toFixed(3)})`;
          ctx.stroke();
        }
      }

      if (mouse.active) {
        const mdx = a.x - mouse.x;
        const mdy = a.y - mouse.y;
        const mDistSq = mdx * mdx + mdy * mdy;
        if (mDistSq < MOUSE_DIST_SQ) {
          const alpha = (1 - mDistSq / MOUSE_DIST_SQ) * 0.5;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(16, 240, 160, ${alpha.toFixed(3)})`;
          ctx.stroke();
        }
      }
    }

    // Draw nodes on top (with subtle halo when energized)
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      const radius = a.r + a.energy * 2;
      if (a.energy > 0.08) {
        ctx.beginPath();
        ctx.arc(a.x, a.y, radius * 2.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(16, 240, 160, ${(a.energy * 0.26).toFixed(3)})`;
        ctx.fill();
      }
      ctx.beginPath();
      ctx.arc(a.x, a.y, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(${a.color}, ${Math.min(1, 0.7 * a.depth + a.energy * 0.35).toFixed(3)})`;
      ctx.fill();
    }

    rafId = requestAnimationFrame(draw);
  }

  function startLoop() {
    if (!rafId && isVisible && !document.hidden) {
      lastTime = 0;
      rafId = requestAnimationFrame(draw);
    }
  }

  const heroObserver = new IntersectionObserver((entries) => {
    isVisible = entries[0]?.isIntersecting ?? true;
    if (isVisible) startLoop();
  });
  const heroEl = canvas.parentElement;
  if (heroEl) {
    heroObserver.observe(heroEl);
    if (!isCoarsePointer) {
      heroEl.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
        mouse.active = true;
      }, { passive: true });
      heroEl.addEventListener("mouseleave", () => {
        mouse.active = false;
        mouse.x = -999;
        mouse.y = -999;
      });
    }
    heroEl.addEventListener("click", (e) => {
      if (e.target.closest("a, button, .flip-card")) return;
      const rect = canvas.getBoundingClientRect();
      spawnPulse(e.clientX - rect.left, e.clientY - rect.top);
    });
  }

  let resizeTimer;
  document.addEventListener("visibilitychange", startLoop);
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => resize(false), 120);
  }, { passive: true });

  resize(true);
  startLoop();
  setTimeout(() => spawnPulse(width * 0.35, height * 0.45), 350);
}
