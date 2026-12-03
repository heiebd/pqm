/**
 * ============================================================================
 * POST QUANTUM MONTRA ($PQM) CONFIG — Update CA and social links before launch!
 * ============================================================================
 */
const COIN_CONFIG = {
  name: "Post Quantum Montra",
  ticker: "$PQM",
  contractAddress: "0x703a29ffdfd6cbea505c9694787e69c4d77c7047",
  links: {
    buy: "https://montramarkets.xyz/token/0x703a29ffdfd6cbea505c9694787e69c4d77c7047",
    chart: "https://montramarkets.xyz/token/0x703a29ffdfd6cbea505c9694787e69c4d77c7047",
    twitter: "https://x.com/PQM_Elysium",
    telegram: "https://t.me/",
  },
};

const QUANTUM_LEVELS = [
  { min: 0, rank: "State: Qubit Idle", quote: '"Post-quantum ready. Trade $PQM on montramarkets.xyz."' },
  { min: 5, rank: "State: Superposition ⚛️", quote: '"Matrix energy charging... cyan levels rising!"' },
  { min: 15, rank: "State: Entangled Core 💠", quote: '"Zero tax. Pure post-quantum meme momentum."' },
  { min: 30, rank: "State: Quantum Whale 👑", quote: '"Certified pqm.lat Whale on montramarkets.xyz."' },
];

function applyCoinConfig() {
  document.querySelectorAll("[data-coin-name]").forEach((el) => {
    el.textContent = COIN_CONFIG.name;
  });
  document.querySelectorAll("[data-coin-ticker]").forEach((el) => {
    el.textContent = COIN_CONFIG.ticker;
  });

  const caEl = document.getElementById("ca-text");
  if (caEl) caEl.textContent = COIN_CONFIG.contractAddress;

  document.querySelectorAll("[data-link]").forEach((el) => {
    const key = el.getAttribute("data-link");
    if (COIN_CONFIG.links[key]) {
      el.setAttribute("href", COIN_CONFIG.links[key]);
    }
  });
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove("show"), 2400);
}

function spawnConfetti(originX, originY, count = 18) {
  const container = document.getElementById("confetti-container");
  if (!container) return;

  // Pixel confetti matching pqm-logo.png gradient (Mint -> Cyan -> Deep Teal)
  const colors = ["#8EFFDE", "#54DDAF", "#1FE6D2", "#7AFFD4", "#0C2D31"];
  for (let i = 0; i < count; i++) {
    const piece = document.createElement("span");
    piece.className = "confetti-piece";
    piece.style.left = `${originX}px`;
    piece.style.top = `${originY}px`;
    piece.style.backgroundColor = colors[i % colors.length];

    const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.4;
    const distance = 60 + Math.random() * 110;
    piece.style.setProperty("--dx", `${Math.cos(angle) * distance}px`);
    piece.style.setProperty("--dy", `${Math.sin(angle) * distance - 30}px`);
    piece.style.setProperty("--rot", `${Math.floor(Math.random() * 360 - 180)}deg`);

    container.appendChild(piece);
    setTimeout(() => piece.remove(), 950);
  }
}

function initCopyContract() {
  const copyBtn = document.getElementById("copy-ca-btn");
  if (!copyBtn) return;

  copyBtn.addEventListener("click", async (e) => {
    try {
      await navigator.clipboard.writeText(COIN_CONFIG.contractAddress);
      showToast(`Copied ${COIN_CONFIG.ticker} Contract! ⚛️`);
      const rect = e.currentTarget.getBoundingClientRect();
      spawnConfetti(rect.left + rect.width / 2, rect.top + rect.height / 2, 20);
    } catch {
      showToast("Copy failed — select and copy manually.");
    }
  });
}

function initQuantumCharge() {
  const chargeBtn = document.getElementById("charge-btn");
  const countEl = document.getElementById("charge-count");
  const rankEl = document.getElementById("quantum-rank");
  const quoteEl = document.getElementById("quantum-quote");
  if (!chargeBtn || !countEl || !rankEl || !quoteEl) return;

  let charges = Number(localStorage.getItem("pqm_charges") || 0);

  const renderLevel = () => {
    countEl.textContent = String(charges);
    const level = [...QUANTUM_LEVELS].reverse().find((l) => charges >= l.min) || QUANTUM_LEVELS[0];
    rankEl.textContent = level.rank;
    quoteEl.textContent = level.quote;
  };

  renderLevel();

  chargeBtn.addEventListener("click", (e) => {
    charges += 1;
    localStorage.setItem("pqm_charges", String(charges));
    renderLevel();

    chargeBtn.classList.remove("charged");
    void chargeBtn.offsetWidth;
    chargeBtn.classList.add("charged");

    const rect = chargeBtn.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    spawnConfetti(x, y, charges % 10 === 0 ? 24 : 10);
  });
}

function initVibeModes() {
  const img = document.getElementById("mascot-img");
  const buttons = document.querySelectorAll(".vibe-btn");
  if (!img || !buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      img.style.filter = btn.dataset.filter || "none";
    });
  });
}

function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    const isHidden = menu.hasAttribute("hidden");
    if (isHidden) {
      menu.removeAttribute("hidden");
      toggle.setAttribute("aria-expanded", "true");
    } else {
      menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
    }
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.setAttribute("hidden", "");
      toggle.setAttribute("aria-expanded", "false");
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  applyCoinConfig();
  initCopyContract();
  initQuantumCharge();
  initVibeModes();
  initMobileMenu();
});
