window.addEventListener("DOMContentLoaded", () => {
  const { playClickSound, playSoundAndNavigate, prefersReducedMotion } = window.DanPortfolio;

  const typingTrigger = document.getElementById("typingTrigger");
  const typingImage = document.querySelector(".typing-pixelated");
  const characterStage = document.querySelector(".character-stage");

  if (typingTrigger && typingImage && characterStage) {
    let isLockedOpen = false;

    const setAngryTyping = (active) => {
      typingImage.src = active
        ? "images/Typing Pixelated 3.gif"
        : "images/Typing Pixelated 2.gif";
    };

    const canHover =
      window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    if (canHover) {
      typingTrigger.addEventListener("pointerenter", () => {
        setAngryTyping(true);
      });

      typingTrigger.addEventListener("pointerleave", () => {
        if (!isLockedOpen) {
          setAngryTyping(false);
        }
      });
    }

    typingTrigger.addEventListener("click", (event) => {
      playClickSound(event);
      isLockedOpen = !isLockedOpen;
      characterStage.classList.toggle("is-bubble-open", isLockedOpen);
      typingTrigger.setAttribute("aria-expanded", String(isLockedOpen));
      setAngryTyping(isLockedOpen);

      if (!prefersReducedMotion() && typeof typingTrigger.animate === "function") {
        typingTrigger.animate(
          [
            { transform: "scale(0.94)" },
            { transform: "scale(1.03)" },
            { transform: "scale(1)" },
          ],
          { duration: 240, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
    });
  }

  const ctaButton = document.getElementById("cTAButtonContainer");
  if (ctaButton) {
    ctaButton.addEventListener("click", (event) => {
      playSoundAndNavigate(event, ctaButton.getAttribute("href"));
    });
  }
});
