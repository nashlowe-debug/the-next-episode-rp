"use strict";

const CONFIG = {
  serverName: "The Next Episode RP",
  discordInvite: "https://discord.gg/6Z7ubRYJbv",

  // Add this when you receive a permanent FiveM join code.
  // Example format only: "abc123"
  fiveMJoinCode: "",

  // Optional direct connection address.
  // Example format only: "play.example.com:30120"
  serverAddress: ""
};

const siteHeader = document.getElementById("siteHeader");
const mobileMenuButton = document.getElementById("mobileMenuButton");
const mainNav = document.getElementById("mainNav");
const cursorGlow = document.getElementById("cursorGlow");
const toast = document.getElementById("toast");
const copyDiscordButton = document.getElementById("copyDiscordButton");
const serverStatus = document.getElementById("serverStatus");
const currentYear = document.getElementById("currentYear");

const playButtons = [
  document.getElementById("playButton"),
  document.getElementById("playButtonBottom")
].filter(Boolean);

let toastTimeout = null;

function showToast(message) {
  clearTimeout(toastTimeout);

  toast.textContent = message;
  toast.classList.add("show");

  toastTimeout = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 3200);
}

function updateHeader() {
  siteHeader.classList.toggle("scrolled", window.scrollY > 20);
}

function openMobileMenu() {
  mainNav.classList.add("open");
  mobileMenuButton.classList.add("active");
  mobileMenuButton.setAttribute("aria-expanded", "true");
  document.body.classList.add("menu-open");
}

function closeMobileMenu() {
  mainNav.classList.remove("open");
  mobileMenuButton.classList.remove("active");
  mobileMenuButton.setAttribute("aria-expanded", "false");
  document.body.classList.remove("menu-open");
}

function toggleMobileMenu() {
  if (mainNav.classList.contains("open")) {
    closeMobileMenu();
  } else {
    openMobileMenu();
  }
}

function getConnectionUrl() {
  if (CONFIG.fiveMJoinCode.trim()) {
    return `https://cfx.re/join/${encodeURIComponent(
      CONFIG.fiveMJoinCode.trim()
    )}`;
  }

  if (CONFIG.serverAddress.trim()) {
    return `fivem://connect/${CONFIG.serverAddress.trim()}`;
  }

  return null;
}

function updateServerConnectionState() {
  const hasConnection = Boolean(getConnectionUrl());

  serverStatus.textContent = hasConnection
    ? "Ready to Connect"
    : "Awaiting Connection";

  playButtons.forEach((button) => {
    if (!button) {
      return;
    }

    button.setAttribute(
      "aria-label",
      hasConnection
        ? `Connect to ${CONFIG.serverName}`
        : "FiveM connection details are not available yet"
    );
  });
}

function handlePlayButton() {
  const connectionUrl = getConnectionUrl();

  if (!connectionUrl) {
    showToast(
      "FiveM connection details are coming soon. Join Discord for the latest server information."
    );

    return;
  }

  window.location.href = connectionUrl;
}

async function copyDiscordInvite() {
  try {
    await navigator.clipboard.writeText(CONFIG.discordInvite);
    showToast("Discord invite copied.");
  } catch {
    const textarea = document.createElement("textarea");

    textarea.value = CONFIG.discordInvite;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";

    document.body.appendChild(textarea);
    textarea.select();

    try {
      document.execCommand("copy");
      showToast("Discord invite copied.");
    } catch {
      showToast("Unable to copy automatically.");
    }

    textarea.remove();
  }
}

function initializeFAQ() {
  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {
    const button = item.querySelector(".faq-question");

    if (!button) {
      return;
    }

    button.addEventListener("click", () => {
      const alreadyOpen = item.classList.contains("open");

      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("open");
      });

      if (!alreadyOpen) {
        item.classList.add("open");
      }
    });
  });
}

function initializeRevealAnimations() {
  const revealElements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

    return;
  }

  const observer = new IntersectionObserver(
    (entries, activeObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }

        entry.target.classList.add("visible");
        activeObserver.unobserve(entry.target);
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px"
    }
  );

  revealElements.forEach((element) => {
    observer.observe(element);
  });
}

function initializeCursorGlow() {
  if (
    !window.matchMedia("(pointer: fine)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
    cursorGlow.style.opacity = "1";
  });

  document.documentElement.addEventListener("mouseleave", () => {
    cursorGlow.style.opacity = "0";
  });
}

function initializeSmoothNavigation() {
  const internalLinks = document.querySelectorAll('a[href^="#"]');

  internalLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth <= 980) {
        closeMobileMenu();
      }
    });
  });
}

function initializeEvents() {
  window.addEventListener("scroll", updateHeader, {
    passive: true
  });

  mobileMenuButton.addEventListener("click", toggleMobileMenu);

  copyDiscordButton.addEventListener("click", copyDiscordInvite);

  playButtons.forEach((button) => {
    button.addEventListener("click", handlePlayButton);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 980) {
      closeMobileMenu();
    }
  });
}

function initialize() {
  currentYear.textContent = String(new Date().getFullYear());

  updateHeader();
  updateServerConnectionState();

  initializeEvents();
  initializeFAQ();
  initializeRevealAnimations();
  initializeCursorGlow();
  initializeSmoothNavigation();
}

initialize();