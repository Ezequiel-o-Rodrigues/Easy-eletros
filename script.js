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

const applianceScenes = {
  fridge: '<g class="art-appliance"><rect class="art-shell" x="112" y="43" width="96" height="231" rx="18"/><path class="art-panel" d="M115 153h90v3h-90z"/><path class="art-detail" d="M185 78v39m0 55v48"/><rect class="art-screen" x="126" y="66" width="35" height="15" rx="5"/><path class="art-screen-line" d="M132 73h22"/><circle class="art-led" cx="195" cy="75" r="3"/><path class="art-shine" d="M123 95v47m0 31v82"/></g>',
  washer: '<g class="art-appliance"><rect class="art-shell" x="84" y="75" width="152" height="169" rx="22"/><path class="art-panel" d="M89 119h142v3H89z"/><rect class="art-screen" x="101" y="90" width="42" height="15" rx="5"/><path class="art-screen-line" d="M108 97h20"/><circle class="art-led" cx="215" cy="99" r="4"/><circle class="art-door" cx="160" cy="177" r="49"/><circle class="art-glass" cx="160" cy="177" r="38"/><path class="art-water" d="M129 188q15-13 30 0t31 0"/><path class="art-shine" d="M145 149a35 35 0 0 1 32-1"/><path class="art-foot" d="M108 245v8m104-8v8"/></g>',
  "washer-dryer": '<g class="art-appliance"><rect class="art-shell" x="84" y="75" width="152" height="169" rx="22"/><path class="art-panel" d="M89 119h142v3H89z"/><rect class="art-screen" x="101" y="90" width="42" height="15" rx="5"/><path class="art-screen-line" d="M108 97h20"/><circle class="art-led" cx="215" cy="99" r="4"/><circle class="art-door" cx="160" cy="177" r="49"/><circle class="art-glass" cx="160" cy="177" r="38"/><path class="art-water" d="M130 186q14-12 29 0t31 0"/><path class="art-heat" d="M146 166q-8-9 0-18m14 18q-8-9 0-18m14 18q-8-9 0-18"/><path class="art-shine" d="M145 149a35 35 0 0 1 32-1"/><path class="art-foot" d="M108 245v8m104-8v8"/></g>',
  dryer: '<g class="art-appliance"><rect class="art-shell" x="84" y="75" width="152" height="169" rx="22"/><path class="art-panel" d="M89 119h142v3H89z"/><rect class="art-screen" x="101" y="90" width="42" height="15" rx="5"/><path class="art-screen-line" d="M108 97h20"/><circle class="art-led" cx="215" cy="99" r="4"/><circle class="art-door" cx="160" cy="177" r="49"/><circle class="art-glass" cx="160" cy="177" r="38"/><path class="art-heat" d="M146 185q-8-9 0-18m14 18q-8-9 0-18m14 18q-8-9 0-18"/><path class="art-shine" d="M145 149a35 35 0 0 1 32-1"/><path class="art-foot" d="M108 245v8m104-8v8"/></g>',
  minifridge: '<g class="art-appliance"><rect class="art-shell" x="116" y="90" width="88" height="155" rx="16"/><path class="art-panel" d="M119 143h82v3h-82z"/><rect class="art-screen" x="130" y="105" width="28" height="12" rx="4"/><path class="art-detail" d="M187 112v19m0 25v31"/><circle class="art-led" cx="177" cy="111" r="3"/><path class="art-shine" d="M127 159v68"/><path class="art-foot" d="M130 247v6m60-6v6"/></g>',
  dishwasher: '<g class="art-appliance"><path class="art-shell" d="M75 103q0-15 16-15h138q16 0 16 15v126q0 13-14 13H89q-14 0-14-13z"/><path class="art-panel" d="M80 124h160v3H80z"/><rect class="art-screen" x="94" y="99" width="38" height="13" rx="4"/><circle class="art-led" cx="225" cy="106" r="4"/><path class="art-rack" d="M101 146h118m-112 14h106m-101 0v48m47-48v48m48-48v48"/><path class="art-plate" d="M130 153a16 16 0 1 0 32 0m-26 0a10 10 0 1 0 20 0m6 0a16 16 0 1 0 32 0m-26 0a10 10 0 1 0 20 0"/><path class="art-shine" d="M90 140v70"/><path class="art-foot" d="M97 243v8m110-8v8"/></g>',
  microwave: '<g class="art-appliance"><rect class="art-shell" x="66" y="96" width="188" height="131" rx="21"/><rect class="art-panel" x="82" y="113" width="121" height="96" rx="11"/><rect class="art-glass" x="89" y="120" width="107" height="82" rx="8"/><circle class="art-plate" cx="142" cy="163" r="27"/><path class="art-screen" d="M215 121h24v17h-24z"/><path class="art-screen-line" d="M220 130h14"/><circle class="art-knob" cx="227" cy="161" r="8"/><circle class="art-led" cx="227" cy="189" r="3"/><path class="art-shine" d="M98 128h30m-30 8h13"/><path class="art-foot" d="M87 228v7m147-7v7"/></g>',
  oven: '<g class="art-appliance"><rect class="art-shell" x="91" y="58" width="138" height="211" rx="20"/><path class="art-panel" d="M96 105h128v3H96z"/><rect class="art-screen" x="108" y="73" width="47" height="20" rx="6"/><path class="art-screen-line" d="M116 83h27"/><circle class="art-knob" cx="185" cy="83" r="8"/><circle class="art-led" cx="209" cy="83" r="4"/><rect class="art-glass" x="107" y="121" width="106" height="127" rx="12"/><path class="art-rack" d="M119 159h82m-82 31h82m-74-27v23m65-23v23"/><path class="art-heat" d="M139 151q-8-9 0-18m17 18q-8-9 0-18m17 18q-8-9 0-18"/><path class="art-shine" d="M116 132v98"/></g>',
  stove: '<g class="art-appliance"><rect class="art-shell" x="73" y="94" width="174" height="157" rx="19"/><path class="art-panel" d="M78 155h164v3H78z"/><circle class="art-burner" cx="119" cy="124" r="22"/><circle class="art-burner-center" cx="119" cy="124" r="10"/><circle class="art-burner" cx="199" cy="124" r="22"/><circle class="art-burner-center" cx="199" cy="124" r="10"/><circle class="art-knob" cx="137" cy="145" r="5"/><circle class="art-knob" cx="160" cy="145" r="5"/><circle class="art-knob" cx="183" cy="145" r="5"/><rect class="art-glass" x="91" y="169" width="138" height="65" rx="9"/><path class="art-rack" d="M105 210h110m-102-16h94"/><path class="art-shine" d="M99 177v42"/><path class="art-foot" d="M96 253v7m128-7v7"/></g>'
};

const iconMarkup = (type) => `<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" focusable="false">${applianceIcons[type]}</svg>`;

document.querySelectorAll(".service-icon[data-appliance]").forEach((icon) => {
  const drawing = applianceIcons[icon.dataset.appliance];
  if (drawing) icon.innerHTML = iconMarkup(icon.dataset.appliance);
});

document.querySelectorAll(".service-visual[data-appliance]").forEach((visual) => {
  const drawing = applianceScenes[visual.dataset.appliance];
  if (!drawing) return;

  visual.innerHTML = `<span class="visual-orbit orbit-one"></span><span class="visual-orbit orbit-two"></span><svg class="appliance-art" viewBox="0 0 320 320" fill="none" aria-hidden="true"><defs><linearGradient id="art-shell" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#fff"/><stop offset="1" stop-color="#c8e3ff"/></linearGradient><linearGradient id="art-glass" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#c9f3ff"/><stop offset=".52" stop-color="#72baf0"/><stop offset="1" stop-color="#2770c7"/></linearGradient><radialGradient id="art-aura"><stop stop-color="#8bddff" stop-opacity=".5"/><stop offset="1" stop-color="#8bddff" stop-opacity="0"/></radialGradient><filter id="art-glow" x="-60%" y="-60%" width="220%" height="220%"><feGaussianBlur stdDeviation="3" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><circle class="art-aura" cx="160" cy="158" r="108"/><circle class="art-orbit" cx="160" cy="158" r="126"/><circle class="art-orbit art-orbit-inner" cx="160" cy="158" r="105"/><path class="art-crosshair" d="M160 20v276M22 158h276"/><circle class="art-orbit-dot" cx="160" cy="32" r="4"/>${drawing}<g class="art-sparkles"><circle cx="70" cy="82" r="2"/><circle cx="245" cy="78" r="2"/><circle cx="60" cy="223" r="2"/><circle cx="254" cy="230" r="2"/></g></svg><b>${visual.dataset.label || ""}</b>`;
});
