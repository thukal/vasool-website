// Shared helpers for demo clips. A clip defines SCENES = [[id, start, end], …]
// and update(t); render(t) — called by render.swift for every frame — fades
// scenes in/out and then calls update(t). Everything is a pure function of t.
const clamp = (x) => Math.max(0, Math.min(1, x));
const ramp = (t, a, b) => clamp((t - a) / (b - a));
const ease = (x) => x * x * (3 - 2 * x);
const $ = (id) => document.getElementById(id);
const show = (id, t, a, b = a + 0.4) => { $(id).style.opacity = ease(ramp(t, a, b)); };
const FADE = 0.35;

function render(t) {
  for (const [id, a, b] of SCENES) {
    const fin = a === 0 ? 1 : ease(ramp(t, a - FADE / 2, a + FADE / 2));
    const fout = 1 - ease(ramp(t, b - FADE / 2, b + FADE / 2));
    $(id).style.opacity = Math.min(fin, fout);
  }
  if (typeof update === "function") update(t);
}
window.addEventListener("load", () => render(0));
