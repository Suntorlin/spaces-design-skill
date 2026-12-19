// Spaces free skill: list tappable elements with a hit area smaller than 44 x 44 px.
// Paste into the browser console on the rendered page. The result must be an empty table.
(() => {
  const MIN = 44;
  const sel = 'a[href], button, input:not([type=hidden]), select, textarea, summary, label[for], [role=button], [role=link], [role=checkbox], [role=switch], [role=radio], [role=tab], [role=menuitem], [tabindex]:not([tabindex="-1"])';
  const hit = (el) => {
    const r = el.getBoundingClientRect();
    let w = r.width, h = r.height;
    // A ::before or ::after with position:absolute and negative inset can extend the hit area.
    for (const p of ['::before', '::after']) {
      const s = getComputedStyle(el, p);
      if (s.content === 'none' || s.position !== 'absolute') continue;
      const n = (v) => (v.endsWith('px') ? parseFloat(v) : 0);
      w = Math.max(w, r.width - n(s.left) - n(s.right));
      h = Math.max(h, r.height - n(s.top) - n(s.bottom));
    }
    return { w: Math.round(w), h: Math.round(h) };
  };
  const rows = [...document.querySelectorAll(sel)]
    .filter((el) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed')
    .map((el) => ({ el, ...hit(el), name: (el.getAttribute('aria-label') || el.textContent || el.name || el.type || '').trim().slice(0, 40) }))
    .filter((x) => x.w < MIN || x.h < MIN);
  console.table(rows.map(({ name, w, h, el }) => ({ name, w, h, tag: el.tagName.toLowerCase() })));
  return rows.length;
})();
