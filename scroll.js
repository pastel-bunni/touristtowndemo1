/* Scroll pop-in: elements fade up and pop in as they enter the screen. */
(function () {
  if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var SEL = ".scrap,.heroArt,h2,.ptitle,.paper,.note,.polaroid,.ticket";
  function init() {
    document.documentElement.classList.add("js");
    var items = [].slice.call(document.querySelectorAll(SEL)).filter(function (e) {
      return !e.parentElement.closest(SEL);
    });
    var seen = new Map();
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); setTimeout(function () { en.target.classList.add("done"); }, 1400); }
      });
    }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    items.forEach(function (el) {
      var n = seen.get(el.parentElement) || 0;
      seen.set(el.parentElement, n + 1);
      el.style.setProperty("--d", Math.min(n, 5) * 90 + "ms");
      el.classList.add("reveal");
      io.observe(el);
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
