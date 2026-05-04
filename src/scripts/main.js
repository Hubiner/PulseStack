const themeToggle = document.querySelector(".theme-toggle");
const themeToggleLabel = document.querySelector(".theme-toggle__label");
const billingSwitch = document.getElementById("billing-switch");
const priceValues = document.querySelectorAll(".price-value");
const faqButtons = document.querySelectorAll(".faq-question");
const revealElements = document.querySelectorAll(".reveal-on-scroll");
const magneticButtons = document.querySelectorAll(".magnetic");
const dashboardTitle = document.getElementById("dashboard-title");
const dashboardStats = document.getElementById("dashboard-stats");
const dashboardActivity = document.getElementById("dashboard-activity");
const dashboardAlerts = document.getElementById("dashboard-alerts");
const dashboardPeriod = document.getElementById("dashboard-period");
const dashboardPanel = document.getElementById("dashboard-panel");
const sparkline = document.getElementById("sparkline");
const dashboardTabs = document.querySelectorAll(".dashboard-tab");
const scenarioRange = document.getElementById("scenario-range");

const {
  getDashboardState,
  getNextTheme,
  getPricingMetadata,
  getThemeLabel,
} = window.SiteState || {};

const THEME_KEY = "site-2-saas-theme";

let currentTab = "overview";
let currentScenario = Number(scenarioRange?.value || 1);

function applyTheme(theme) {
  document.body.dataset.theme = theme;
  const isLight = theme === "light";
  themeToggle?.setAttribute("aria-pressed", String(isLight));

  if (themeToggleLabel && typeof getThemeLabel === "function") {
    themeToggleLabel.textContent = getThemeLabel(theme);
  }
}

function initializeTheme() {
  const savedTheme = localStorage.getItem(THEME_KEY);
  const systemPrefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
  const theme = savedTheme || (systemPrefersLight ? "light" : "dark");

  applyTheme(theme);
}

function toggleTheme() {
  if (typeof getNextTheme !== "function") {
    return;
  }

  const nextTheme = getNextTheme(document.body.dataset.theme);
  localStorage.setItem(THEME_KEY, nextTheme);
  applyTheme(nextTheme);
}

function animatePrice(element, nextValue) {
  const startValue = Number(element.textContent);
  const duration = 380;
  const startTime = performance.now();

  element.classList.remove("is-animating");
  void element.offsetWidth;
  element.classList.add("is-animating");

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.round(startValue + (nextValue - startValue) * eased);
    element.textContent = String(value);

    if (progress < 1) {
      requestAnimationFrame(step);
    }
  }

  requestAnimationFrame(step);
}

function updateBilling(isYearly) {
  if (typeof getPricingMetadata !== "function") {
    return;
  }

  const pricingMetadata = getPricingMetadata(isYearly);
  billingSwitch?.classList.toggle("is-yearly", isYearly);
  billingSwitch?.setAttribute("aria-pressed", String(isYearly));
  billingSwitch?.setAttribute("aria-label", pricingMetadata.ariaLabel);

  priceValues.forEach((price) => {
    const target = Number(price.dataset[isYearly ? "yearly" : "monthly"]);
    const suffix = price.parentElement?.querySelector(".suffix");

    animatePrice(price, target);
    if (suffix) {
      suffix.textContent = pricingMetadata.suffix;
    }
  });
}

function createStatCard(stat) {
  return `
    <article>
      <span>${stat.label}</span>
      <strong>${stat.value}</strong>
      <small>${stat.note}</small>
    </article>
  `;
}

function createActivityItem([label, time]) {
  return `
    <li>
      <strong>${label}</strong>
      <span>${time}</span>
    </li>
  `;
}

function renderSparkline(values) {
  if (!sparkline) {
    return;
  }

  sparkline.innerHTML = values
    .map((value) => `<span style="height:${value}%"></span>`)
    .join("");
}

function syncActiveTab() {
  dashboardTabs.forEach((tab) => {
    const isActive = tab.dataset.tab === currentTab;
    tab.classList.toggle("is-active", isActive);
    tab.setAttribute("aria-selected", String(isActive));
    tab.tabIndex = isActive ? 0 : -1;

    if (isActive) {
      dashboardPanel?.setAttribute("aria-labelledby", tab.id);
    }
  });
}

function renderDashboard() {
  if (typeof getDashboardState !== "function") {
    return;
  }

  const state = getDashboardState(currentTab, currentScenario);

  currentTab = state.tab;
  dashboardTitle.textContent = state.title;
  dashboardPeriod.textContent = state.period;
  dashboardAlerts.textContent = state.alerts;
  dashboardStats.innerHTML = state.stats.map(createStatCard).join("");
  dashboardActivity.innerHTML = state.activity.map(createActivityItem).join("");
  renderSparkline(state.chart);
  syncActiveTab();
}

function focusTabAtIndex(index) {
  const tab = dashboardTabs[index];

  if (tab) {
    tab.focus();
    currentTab = tab.dataset.tab;
    renderDashboard();
  }
}

function setupDashboard() {
  if (!dashboardTabs.length || !scenarioRange) {
    return;
  }

  dashboardTabs.forEach((button, index) => {
    button.addEventListener("click", () => {
      currentTab = button.dataset.tab;
      renderDashboard();
    });

    button.addEventListener("keydown", (event) => {
      const lastIndex = dashboardTabs.length - 1;

      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        event.preventDefault();
        focusTabAtIndex(index === lastIndex ? 0 : index + 1);
      }

      if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        event.preventDefault();
        focusTabAtIndex(index === 0 ? lastIndex : index - 1);
      }

      if (event.key === "Home") {
        event.preventDefault();
        focusTabAtIndex(0);
      }

      if (event.key === "End") {
        event.preventDefault();
        focusTabAtIndex(lastIndex);
      }
    });
  });

  scenarioRange.addEventListener("input", (event) => {
    currentScenario = Number(event.target.value);
    renderDashboard();
  });

  renderDashboard();
}

function setupFaq() {
  faqButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const expanded = button.getAttribute("aria-expanded") === "true";
      const panel = document.getElementById(button.getAttribute("aria-controls"));

      faqButtons.forEach((item) => {
        const otherPanel = document.getElementById(item.getAttribute("aria-controls"));
        item.setAttribute("aria-expanded", "false");
        otherPanel.hidden = true;
      });

      button.setAttribute("aria-expanded", String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });
}

function setupRevealOnScroll() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealElements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  revealElements.forEach((element) => observer.observe(element));
}

function setupMagneticButtons() {
  if (window.matchMedia("(pointer: coarse)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  magneticButtons.forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const offsetX = event.clientX - rect.left - rect.width / 2;
      const offsetY = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${offsetX * 0.12}px, ${offsetY * 0.12}px)`;
    });

    button.addEventListener("mouseleave", () => {
      button.style.transform = "";
    });
  });
}

themeToggle?.addEventListener("click", toggleTheme);
billingSwitch?.addEventListener("click", () => {
  const isYearly = !billingSwitch.classList.contains("is-yearly");
  updateBilling(isYearly);
});

initializeTheme();
updateBilling(false);
setupDashboard();
setupFaq();
setupRevealOnScroll();
setupMagneticButtons();
