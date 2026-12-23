/* =====================================================================
   TEMPLATE FOR A NEW DESIGN TYPE  (copy to layouts/type2.js, type3.js …)

   1. Copy this file and rename it, e.g. layouts/type2.js
   2. Change KEY below to 'type2'
   3. Add <script src="layouts/type2.js"></script> in index.html (slot is marked)
   4. In themes.js, give new themes  layout: 'type2'
   5. Add layout-specific CSS at the bottom of styles.css under a  .l-type2  block
      (the page root gets class="l-type2" automatically)

   render(theme, SITE, helpers) → returns the page HTML string
   mount(theme, SITE, helpers)  → wires up interactivity, returns a cleanup function
   helpers = { $, esc, pad, store }
   Theme tokens (--bg, --acc, --display …) are already applied, so CSS can use them directly.

   This file is NOT loaded by index.html. It is only a starting point.
   ===================================================================== */
(function () {
  const KEY = 'typeN';

  function render(t, S, { esc }) {
    return `
<header class="g" style="padding-block:120px">
  <div class="in">
    <h1 class="disp" style="font-size:clamp(48px,9vw,120px);margin:0">${esc(t.name.join(' '))}</h1>
    <p class="tag">${esc(t.tagline)}</p>
  </div>
</header>`;
  }

  function mount(t, S, helpers) {
    return () => {};
  }

  window.LAYOUTS = window.LAYOUTS || {};
  /* add  type: 'Type 2'  to show this layout under an existing design type in the theme bar */
  window.LAYOUTS[KEY] = { label: 'Type N', name: 'Describe the layout', render, mount };
})();
