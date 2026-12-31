const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

if (menuButton && navigation) {
  menuButton.addEventListener("click", () => {
    const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isExpanded));
    navigation.classList.toggle("is-open", !isExpanded);
  });

  navigation.addEventListener("click", (event) => {
    if (event.target instanceof HTMLAnchorElement) {
      menuButton.setAttribute("aria-expanded", "false");
      navigation.classList.remove("is-open");
    }
  });
}

document.querySelectorAll("[data-current-year]").forEach((element) => {
  element.textContent = String(new Date().getFullYear());
});

const applianceIcons = {
  washer: '<rect x="15" y="9" width="34" height="46" rx="7"/><path d="M17 19h30"/><circle cx="32" cy="36" r="11"/><path d="M27 36a5 5 0 0 0 9 3"/>',
  "washer-dryer": '<rect x="15" y="9" width="34" height="46" rx="7"/><path d="M17 19h30"/><circle cx="32" cy="37" r="11"/><path d="M27 38a5 5 0 0 0 9 3M41 14h2"/>',
  dryer: '<rect x="15" y="9" width="34" height="46" rx="7"/><path d="M17 19h30"/><circle cx="32" cy="37" r="11"/><path d="M26 34c3-4 9-4 12 0m-12 6c3-4 9-4 12 0"/>',
  fridge: '<rect x="18" y="6" width="28" height="52" rx="5"/><path d="M18 31h28M40 17v7m0 14v7"/>',
  minifridge: '<rect x="18" y="12" width="28" height="42" rx="5"/><path d="M18 29h28M40 19v5m0 9v6"/>',
  dishwasher: '<rect x="12" y="15" width="40" height="38" rx="5"/><path d="M14 24h36m-30 7c0 12 16 15 24 6M22 18h2m5 0h2m5 0h2"/>',
  microwave: '<rect x="9" y="17" width="46" height="32" rx="6"/><rect x="14" y="22" width="29" height="22" rx="3"/><path d="M48 25v2m0 5v2m0 5v2"/>',
  oven: '<rect x="14" y="7" width="36" height="50" rx="5"/><path d="M16 19h32m-28 6h24v25H20zM23 13h1m8 0h1m8 0h1"/>',
  stove: '<path d="M12 17h40v36H12zM12 26h40"/><circle cx="22" cy="22" r="3"/><circle cx="42" cy="22" r="3"/><path d="M19 32h26v16H19z"/>'
};

document.querySelectorAll(".service-icon[data-appliance]").forEach((icon) => {
  const drawing = applianceIcons[icon.dataset.appliance];
  if (drawing) {
    icon.innerHTML = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" focusable="false">${drawing}</svg>`;
  }
});

document.querySelectorAll(".service-visual[data-appliance]").forEach((visual) => {
  const drawing = applianceIcons[visual.dataset.appliance];
  if (drawing) {
    visual.innerHTML = `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${drawing}</svg>`;
  }
});

// Google Ads (Easy) — contadores de clique no WhatsApp e em ligação.
window.dataLayer = window.dataLayer || [];
function gtag() { window.dataLayer.push(arguments); }
gtag("js", new Date());
gtag("config", "AW-18666989417");

const googleAdsTag = document.createElement("script");
googleAdsTag.async = true;
googleAdsTag.src = "https://www.googletagmanager.com/gtag/js?id=AW-18666989417";
document.head.appendChild(googleAdsTag);

document.addEventListener("click", (event) => {
  const link = event.target instanceof Element ? event.target.closest("a[href]") : null;
  if (!link) return;

  const href = link.getAttribute("href") || "";
  let sendTo = null;
  if (href.includes("wa.me/5564992070004") || href.includes("api.whatsapp.com")) {
    sendTo = "AW-18666989417/Du5_CNDv99gdEOnOjsVF";
  } else if (href.startsWith("tel:")) {
    sendTo = "AW-18666989417/vDo2CNPv99gdEOnOjsVF";
  }

  if (sendTo) {
    gtag("event", "conversion", {
      send_to: sendTo,
      value: 0,
      currency: "BRL"
    });
  }
});
