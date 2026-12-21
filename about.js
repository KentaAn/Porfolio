window.addEventListener("DOMContentLoaded", () => {
  const { playClickSound, playHoverSound, playSoundAndNavigate, prefersReducedMotion, getLang } =
    window.DanPortfolio;

  const staticPose = document.getElementById("staticPose");
  const poseStatus = document.getElementById("poseStatus");
  const arrowLeft = document.getElementById("arrowLeft");
  const arrowRight = document.getElementById("arrowRight");

  const poses = [
    {
      src: "images/Static Pose.gif",
      label: { en: "POSE 1/3 • IDLE", vi: "TƯ THẾ 1/3 • ĐỨNG YÊN" },
      alt: {
        en: "Pixel character pose: Static Idle",
        vi: "Nhân vật pixel: Tư thế đứng yên",
      },
    },
    {
      src: "images/Listening.gif",
      label: { en: "POSE 2/3 • LISTENING", vi: "TƯ THẾ 2/3 • NGHE NHẠC" },
      alt: {
        en: "Pixel character pose: Listening with headphones",
        vi: "Nhân vật pixel: Đang đeo tai nghe",
      },
    },
    {
      src: "images/Interacting.gif",
      label: { en: "POSE 3/3 • INTERACTING", vi: "TƯ THẾ 3/3 • TƯƠNG TÁC" },
      alt: {
        en: "Pixel character pose: Interacting",
        vi: "Nhân vật pixel: Đang tương tác",
      },
    },
  ];
  let currentGifIndex = 0;

  function renderPoseText() {
    const lang = getLang();
    const current = poses[currentGifIndex];
    if (staticPose) staticPose.alt = current.alt[lang];
    if (poseStatus) poseStatus.textContent = current.label[lang];
  }

  function showPose(nextIndex, direction, event) {
    if (event) playClickSound(event);
    currentGifIndex = (nextIndex + poses.length) % poses.length;
    const current = poses[currentGifIndex];

    if (staticPose) {
      staticPose.src = current.src;
      if (!prefersReducedMotion() && typeof staticPose.animate === "function") {
        const offsetX = direction < 0 ? -10 : 10;
        staticPose.animate(
          [
            { opacity: 0.72, transform: `translateX(${offsetX}px) scale(0.95)` },
            { opacity: 1, transform: "translateX(0) scale(1)" },
          ],
          { duration: 220, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
    }

    renderPoseText();

    if (poseStatus && !prefersReducedMotion() && typeof poseStatus.animate === "function") {
      poseStatus.animate(
        [{ transform: "scale(1.07)" }, { transform: "scale(1)" }],
        { duration: 180, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
      );
    }
  }

  if (arrowLeft) {
    arrowLeft.addEventListener("click", (event) => {
      showPose(currentGifIndex - 1, -1, event);
    });
  }

  if (arrowRight) {
    arrowRight.addEventListener("click", (event) => {
      showPose(currentGifIndex + 1, 1, event);
    });
  }

  renderPoseText();

  // Hover cipher-decode scramble per bio paragraph (syncs with live language switches)
  const paragraphs = Array.from(document.querySelectorAll(".my-name-is"));
  const canHover =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const activeCleanups = [];

  if (paragraphs.length > 0) {
    const scrambleGlyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789#$%&*";
    const randomGlyph = () =>
      scrambleGlyphs[Math.floor(Math.random() * scrambleGlyphs.length)];

    paragraphs.forEach((paragraph) => {
      let activeTimer = null;

      const getSourceText = () => paragraph.dataset.cleanText || paragraph.textContent.replace(/\s+/g, " ").trim();

      const stopAndRestore = () => {
        if (activeTimer) {
          clearInterval(activeTimer);
          activeTimer = null;
        }
        paragraph.textContent = getSourceText();
        paragraph.classList.remove("is-scrambling");
      };

      activeCleanups.push(() => {
        if (activeTimer) {
          clearInterval(activeTimer);
          activeTimer = null;
        }
        paragraph.classList.remove("is-scrambling");
        paragraph.dataset.cleanText = paragraph.textContent.replace(/\s+/g, " ").trim();
      });

      paragraph.dataset.cleanText = paragraph.textContent.replace(/\s+/g, " ").trim();

      const startScramble = () => {
        if (activeTimer) return;
        const originalText = getSourceText();
        playHoverSound();
        paragraph.classList.add("is-scrambling");

        let step = 0;
        const maxSteps = 12;

        activeTimer = setInterval(() => {
          if (step >= maxSteps) {
            stopAndRestore();
            return;
          }

          const revealCount = Math.floor((step / maxSteps) * originalText.length);
          let nextText = "";
          for (let i = 0; i < originalText.length; i++) {
            const ch = originalText[i];
            if (i < revealCount || /\s/.test(ch)) {
              nextText += ch;
            } else {
              nextText += randomGlyph();
            }
          }
          paragraph.textContent = nextText;
          step += 1;
        }, 42);
      };

      if (canHover) {
        paragraph.addEventListener("pointerenter", startScramble);
      } else {
        paragraph.addEventListener("click", startScramble);
      }
    });
  }

  window.addEventListener("dan:langchange", () => {
    renderPoseText();
    activeCleanups.forEach((fn) => fn());
  });

  const aboutProjectsLink = document.getElementById("aboutProjectsLink");
  if (aboutProjectsLink) {
    aboutProjectsLink.addEventListener("click", (event) => {
      playSoundAndNavigate(event, aboutProjectsLink.getAttribute("href"));
    });
  }
});
