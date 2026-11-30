// Small page behaviours: bottom call panel after the first screen (390 layout) and closing the mobile menu.
const root = document.documentElement;
const hero = document.getElementById("hero");
if (hero && "IntersectionObserver" in window) {
  const io = new IntersectionObserver(([entry]) => {
    root.classList.toggle("past-hero", !entry.isIntersecting);
  }, { threshold: 0 });
  io.observe(hero);
}
const menu = document.querySelector<HTMLDetailsElement>("details.menu");
if (menu) {
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { menu.open = false; }));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary")?.focus();
    }
  });
}
// FutureLink on touch screens: a tap shows the «Розділ у розробці» note for about 2 s (hover does not exist there).
const timers = new WeakMap<Element, number>();
const showNote = (el: Element) => {
  el.classList.add("is-tapped");
  window.clearTimeout(timers.get(el));
  timers.set(el, window.setTimeout(() => el.classList.remove("is-tapped"), 2000));
};
document.querySelectorAll(".future-link").forEach((el) => {
  el.addEventListener("click", () => showNote(el));
  el.addEventListener("touchstart", () => showNote(el), { passive: true });
  el.addEventListener("keydown", (e) => {
    const key = (e as KeyboardEvent).key;
    if (key === "Enter" || key === " ") { e.preventDefault(); showNote(el); }
  });
});
