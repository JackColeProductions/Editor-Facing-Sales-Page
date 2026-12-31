"use strict";
// Visitor portal — Editor / Client gate. Clients are a plain link to the
// hiring site; editors dismiss the gate here and the choice is remembered
// for the rest of the browsing session (the head snippet skips the gate
// before first paint on revisit).
const portal = document.getElementById("portal");
if (portal) {
  if (document.documentElement.classList.contains("portal-done")) {
    portal.remove();
  } else {
    const editorBtn = document.getElementById("portalEditor");
    if (editorBtn)
      editorBtn.addEventListener("click", () => {
        try {
          sessionStorage.setItem("vppVisitorType", "editor");
        } catch (e) {}
        portal.classList.add("portal--closing");
        // Matches the .4s opacity transition; also covers reduced-motion,
        // where the transition is disabled and transitionend never fires.
        setTimeout(() => {
          document.documentElement.classList.add("portal-done");
          portal.remove();
        }, 450);
      });
  }
}
const stage = document.querySelector("#vpvision .stage");
let win = 0,
  paused = false,
  run,
  watch,
  offset = 0;
const wins = Array.from(stage.querySelectorAll(".firstWin"), (el) => [
  el.querySelector(".byline strong").textContent.trim(),
]);
const icons = ["M14 6l-6 6 6 6", "M10 6l6 6-6 6", "M9 6v12M15 6v12", "M8 5l10 7-10 7z"];
const ico = (i) =>
  '<svg viewBox="0 0 24 24" fill="' +
  (i === 3 ? "currentColor" : "none") +
  '" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="' +
  (i == 2 ? 3 : 2) +
  '" aria-hidden="true"><path d="' +
  icons[i] +
  '"/></svg>';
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
const nowMovies = ["Stinson", "Jallen", "Juh", "Suleman", "Nicko", "Riyo", "Tipra", "Sacha", "Vexa", "Joe"];
const runtimes = ["1:01", "0:55", "1:02", "0:14", "1:45", "2:27", "0:48", "1:45", "1:46", "0:46"];
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let dispose = () => {};
function wire() {
  dispose();
  const block = stage.querySelector(".wins"),
    rail = stage.querySelector(".reelRail");
  if (!block || !rail) return;
  const stop = block.querySelector("[data-do=stopWins]"),
    playFilm = stage.querySelector("[data-do=stopFilms]");
  const handlers = new AbortController(),
    on = (el, ev, fn) => el.addEventListener(ev, fn, { signal: handlers.signal });
  let pausedWins = motion.matches,
    pausedFilms = motion.matches,
    seen = false,
    visible = false,
    over = false,
    manualUntil = 0,
    lastFrame = 0,
    ct = 0,
    raf,
    px = 0,
    started = false;
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.target === block) seen = e.isIntersecting;
        else visible = e.isIntersecting;
      }),
    { threshold: 0.05 },
  );
  io.observe(block);
  io.observe(rail);
  function markControl(btn, paused, what) {
    btn.innerHTML = ico(paused ? 3 : 2);
    btn.setAttribute("aria-label", (paused ? "Play " : "Pause ") + what);
  }
  const setWin = (n) => {
    win = (n + wins.length) % wins.length;
    block.querySelector("h2 span").textContent = wins[win][0] === "Gawu" ? "nine days." : "week one.";
    block.querySelectorAll(".firstWin").forEach((el, i) => {
      el.inert = i !== win;
      el.setAttribute("aria-hidden", String(i !== win));
    });
    block.querySelectorAll(".author").forEach((el, i) => el.setAttribute("aria-pressed", i === win));
    ct = 0;
  };
  setWin(win);
  markControl(stop, pausedWins, "stories");
  markControl(playFilm, pausedFilms, "interview scroll");
  on(stop, "click", () => {
    pausedWins = !pausedWins;
    markControl(stop, pausedWins, "stories");
  });
  on(playFilm, "click", () => {
    pausedFilms = !pausedFilms;
    markControl(playFilm, pausedFilms, "interview scroll");
  });
  const loop = () => rail.firstElementChild.getBoundingClientRect().width;
  const update = () => {
    const length = loop();
    if (!length) return;
    if (px >= length * 1.5) px -= length;
    if (px < length * 0.5) px += length;
    rail.scrollLeft = px;
  };
  const lead = () =>
    Math.max(0, (rail.clientWidth - rail.firstElementChild.children[0].offsetWidth) / 2) %
    (loop() / nowMovies.length || 1);
  const align = () => {
    px = loop() - lead();
    update();
    started = true;
  };
  const ro = new ResizeObserver(align);
  ro.observe(rail.firstElementChild);
  const nudge = (dir) => {
    px = rail.scrollLeft;
    const stride = loop() / nowMovies.length;
    const dest = (Math.round((px + lead()) / stride) + dir) * stride - lead();
    manualUntil = performance.now() + 2600;
    rail.scrollTo({ left: dest, behavior: motion.matches ? "instant" : "smooth" });
  };
  on(block, "click", (e) => {
    const act = e.target.closest("button")?.dataset.do || "";
    if (/^win[0-9]/.test(act)) setWin(Number(act.slice(-1)));
  });
  on(rail, "mouseenter", () => (over = true));
  on(rail, "mouseleave", () => (over = false));
  on(rail, "focusin", (e) => {
    if (e.target.matches(":focus-visible")) {
      manualUntil = performance.now() + 5500;
      rail.scrollLeft = e.target.offsetLeft - (rail.clientWidth - e.target.offsetWidth) / 2;
    }
  });
  on(rail, "touchstart", () => (manualUntil = Infinity));
  for (const name of ["touchend", "touchcancel", "wheel"])
    on(rail, name, () => {
      manualUntil = performance.now() + 3500;
    });
  for (const [dir, amount] of [
    ["prevFilm", -1],
    ["nextFilm", 1],
  ])
    on(stage.querySelector("[data-do=" + dir + "]"), "click", () => nudge(amount));
  on(motion, "change", () => {
    pausedWins = pausedFilms = motion.matches;
    markControl(stop, pausedWins, "stories");
    markControl(playFilm, pausedFilms, "interview scroll");
  });
  let startX;
  on(block, "touchstart", (e) => {
    startX = e.touches[0].clientX;
  });
  on(block, "touchend", (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 54) setWin(win + (dx < 0 ? 1 : -1));
  });
  function step(t) {
    const dt = lastFrame ? Math.min(t - lastFrame, 64) : 0;
    lastFrame = t;
    if (!document.hidden && !stage.querySelector("dialog[open]")) {
      if (seen && !pausedWins && !block.querySelector(".firstWin :focus-visible")) {
        ct += dt;
        if (ct > 6900) setWin(win + 1);
      }
      if (started && visible && manualUntil <= t) {
        if (Math.abs(px - rail.scrollLeft) > 1.01) px = rail.scrollLeft;
        if (!pausedFilms && !over && !rail.querySelector(":focus-visible")) px += dt * 0.026;
        update();
      }
    }
    raf = requestAnimationFrame(step);
  }
  raf = requestAnimationFrame(step);
  dispose = () => {
    cancelAnimationFrame(raf);
    handlers.abort();
    ro.disconnect();
    io.disconnect();
  };
}
const movies = ["new", "jallen", "juh", "suleman", "nicko", "riyo", "tipra", "sacha", "vexa", "joe"];
function openFilm(i) {
  const modal = document.createElement("dialog");
  modal.className = "filmPlayer";
  modal.setAttribute("aria-label", nowMovies[i] + "’s interview");
  modal.innerHTML =
    '<div class="line"><strong>' +
    nowMovies[i] +
    ' · VP+ editor</strong><button aria-label="Close interview" type="button">×</button></div><video playsinline controls autoplay preload="metadata" poster="/funnel/poster' +
    i +
    '.jpg" src="/media/' +
    movies[i] +
    '-testimonial.mp4"></video><small hidden>Video unavailable. Please try again.</small>';
  stage.append(modal);
  const v = modal.querySelector("video");
  modal.querySelector("button").onclick = () => modal.close();
  modal.onclick = (e) => {
    if (e.target === modal && e.clientX !== undefined) {
      const r = modal.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
    }
  };
  modal.onclose = () => {
    v.pause();
    modal.remove();
  };
  v.onerror = () => {
    const x = modal.querySelector("[hidden]");
    if (x) x.hidden = false;
  };
  modal.showModal();
  v.play().catch(() => {});
}
const fileNotes = [
  [
    "3D text",
    "Tracked 3D Text",
    "Blender",
    "Put a title inside the shot.",
    "Make the words stay on a wall as the camera moves. Check the shot in Blender and adjust the angle.",
    "“Put the title on the brick wall. Keep it behind the host as she walks past.”",
  ],
  [
    "Editorial",
    "Aesthetic Editorial Style",
    "Remotion",
    "Turn a talk into a visual story.",
    "Show the speaker’s point with a split screen, a chart or a page of notes. Use Remotion to set the pace.",
    "“Put the two plans side by side. Bring the host back when she picks one.”",
  ],
  [
    "Kinetic",
    "Kinetic Creator",
    "AI editing",
    "Hook viewers in eight seconds.",
    "Start with a strong line. Make the key words pop on screen as the host says them. Then draw the steps one by one.",
    "“Zoom in on the first word. Draw each step as I say it. Cut the music on the last beat.”",
  ],
];
function selectStyle(index) {
  const file = fileNotes[index];
  const panel = stage.querySelector(".desk");
  const img = panel.querySelector("img");
  img.src = "/funnel/skill" + index + ".webp";
  img.alt = file[1] + " · VP+ library";
  panel.querySelector(".filetag span").textContent = file[1];
  panel.querySelector("h3").textContent = file[3];
  panel.querySelector("p").textContent = file[4];
  const prompt = panel.querySelector(".prompt");
  prompt.replaceChildren(prompt.querySelector("small"), document.createTextNode(file[5]));
  stage.querySelectorAll(".tabs button").forEach((b, i) => b.setAttribute("aria-pressed", String(i === index)));
}
stage.addEventListener("click", (event) => {
  const btn = event.target.closest("button[data-do]");
  if (!btn) return;
  const action = btn.dataset.do;
  if (/^film[0-9]$/.test(action)) openFilm(Number(action.slice(-1)));
  if (/^file[0-2]$/.test(action)) selectStyle(Number(action.slice(-1)));
  if (action === "allNotes") {
    const all = stage.querySelector(".ribbons").classList.toggle("still");
    btn.textContent = all ? "Collapse stories" : "Read all 14 messages";
    btn.setAttribute("aria-expanded", String(all));
  }
});
animate();
wire();
