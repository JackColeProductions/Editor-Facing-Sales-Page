"use strict";
(() => {
  const modal = document.querySelector(".portfolio-dialog");
  const body = modal.querySelector(".profile-body");
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a");
    if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || !modal.showModal) return;
    const match = link.pathname.match(/^\/profile\/([\w-]+)\/?$/);
    const content = match && document.getElementById("profile-" + match[1]);
    if (!content) return;
    e.preventDefault();
    body.replaceChildren(content.content.cloneNode(true));
    modal.showModal();
    body.scrollTop = 0;
  });
  modal.querySelector("button").onclick = () => modal.close();
  modal.addEventListener("close", () => body.replaceChildren());
  modal.addEventListener("click", (e) => {
    if (e.target === modal) modal.close();
  });
})();
