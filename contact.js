window.addEventListener("DOMContentLoaded", () => {
  const { playHoverSound, playSoundAndOpenNewTab } = window.DanPortfolio;

  const canHover =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const interactiveLinks = document.querySelectorAll(".social-icon-link, .contact-pill");
  interactiveLinks.forEach((link) => {
    if (canHover) {
      link.addEventListener("pointerenter", playHoverSound);
    }
    link.addEventListener("click", (event) => {
      playSoundAndOpenNewTab(event, link.href);
    });
  });
});
