"use strict";
const stage = document.querySelector("#vpvision .stage");
let paused = false,
  run,
  watch,
  offset = 0;
function animate() {
  cancelAnimationFrame(run);
  if (watch) watch.disconnect();
  const arc = stage.querySelector(".arc");
  if (!arc) return;
  const items = Array.from(arc.children),
    n = items.length;
  let w,
    h,
    last = 0,
    hover = false,
    drag,
    travel = 0,
    desired = null;
  const mod = (x, n) => ((x % n) + n) % n;
  function arrange() {
    for (let i = 0; i < n; i++) {
      const d = mod(i - offset + n / 2, n) - n / 2;
      const isJob = n === 8;
      items[i].classList.toggle("frontcard", Math.abs(d) < 0.5);
      items[i].style.zIndex = Math.round(50 - 10 * Math.abs(d));
      items[i].style.transform =
        "translate3d(" +
        w * d * (isJob ? 1.052 : 1.105) +
        "px," +
        w * d * d * (isJob ? 0.044 : 0.055) +
        "px,0) rotate(" +
        d * (isJob ? 4.8 : 4.65) +
        "deg)";
    }
  }
  watch = new ResizeObserver(() => {
    w = items[0].offsetWidth;
    h = arc.clientWidth;
    if (n === 8)
      arc.style.setProperty("--bend", Math.max(0, Math.round(w * 0.044 * (h / (2 * w)) ** 2 - w * 0.033)) + "px");
    arrange();
  });
  watch.observe(arc);
  function tick(t) {
    const dt = Math.min(48, t - last) / 1000;
    last = t;
    if (desired != null) {
      offset += (desired - offset) * Math.min(1, dt * 15);
      if (Math.abs(offset - desired) < 0.002) {
        offset = desired;
        desired = null;
      }
      arrange();
    } else if (!paused && !hover && !drag && !arc.contains(document.activeElement) && w) {
      offset = (offset + (dt * 21) / w) % n;
      arrange();
    }
    run = requestAnimationFrame(tick);
  }
  paused = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!paused) run = requestAnimationFrame(tick);
}

animate();
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const video = entry.target;
    if (!entry.isIntersecting || motion.matches) {
      video.pause();
      continue;
    }
    if (!video.src) video.src = video.dataset.loop;
    video.play().catch(() => video.classList.remove("show"));
  }
});
for (const video of document.querySelectorAll("video[data-loop]")) {
  const poster = video.previousElementSibling;
  const reveal = () => video.parentElement.classList.add("loaded");
  if (poster.complete) reveal();
  else {
    poster.onload = reveal;
    poster.onerror = reveal;
  }
  video.onplaying = () => video.classList.add("show");
  observer.observe(video);
}
