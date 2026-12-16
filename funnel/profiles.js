"use strict";
(() => {
  const modal = document.querySelector(".portfolio-dialog");
  const body = modal.querySelector(".profile-body");
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a, button[data-review-profile]");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !modal.showModal) return;
    const match = link.pathname?.match(/^\/profile\/([\w-]+)\/?$/);
    const profile = link.dataset.reviewProfile || match?.[1];
    const content = profile && document.getElementById("profile-" + profile);
    if (!content) return;
    e.preventDefault();
    body.replaceChildren(content.content.cloneNode(true));
    // Keep the player in the layout while the exact cover for each clip decodes.
    for (const video of body.querySelectorAll("video[poster]")) {
      const poster = new Image();
      const reveal = () => video.classList.remove("loading-poster");
      video.classList.add("loading-poster");
      poster.onload = poster.onerror = reveal;
      poster.src = video.poster;
      setTimeout(reveal, 1500);
    }
    modal.showModal();
    body.scrollTop = 0;
  });
  modal.querySelector("button").onclick = () => modal.close();
  modal.addEventListener("close", () => {
    if (!modal.open) body.replaceChildren();
  });
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
})();
