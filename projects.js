window.addEventListener("DOMContentLoaded", () => {
  const { playClickSound, playSoundAndOpenNewTab, prefersReducedMotion, getLang } =
    window.DanPortfolio;

  const slideContent = [
    {
      role: {
        en: "COLORIST • EDITOR • VFX • MIXING ENGINEER",
        vi: "CHỈNH MÀU • DỰNG PHIM • VFX • MIXING ENGINEER",
      },
      title: {
        en: "BẠN ZAII (VISUALIZER)",
        vi: "BẠN ZAII (VISUALIZER)",
      },
      paragraph: {
        en: "A playful rap music video by the two artists, DAN & NAMMVEE, capturing the awkward charm of a hopeless romantic trying too hard to impress, all wrapped in punchy visual transitions.",
        vi: "MV rap hài hước của bộ đôi DAN & NAMMVEE, ghi lại nét duyên ngây ngô của một chàng trai si tình cố gắng ghi điểm, được kết nối bằng những cú chuyển cảnh giàu năng lượng.",
      },
      link: "https://youtu.be/EeuRCN5Yass",
      previewImage: "images/ban-zaiii-preview.png",
      stillImage: "images/Project 14.png",
      embedUrl: "https://www.youtube-nocookie.com/embed/EeuRCN5Yass?autoplay=1&mute=1&controls=0&loop=1&playlist=EeuRCN5Yass&start=15&playsinline=1",
    },
    {
      role: {
        en: "COLORIST",
        vi: "CHỈNH MÀU",
      },
      title: {
        en: "NAM&VAN DOCUMENTARY",
        vi: "PHIM TÀI LIỆU NAM&VAN",
      },
      paragraph: {
        en: "An intimate pre-wedding documentary chronicling quiet, unscripted moments of affection, set against warm natural light and soft, film-emulated tones.",
        vi: "Bộ phim tài liệu pre-wedding giàu cảm xúc, lưu giữ những khoảnh khắc tự nhiên không kịch bản dưới ánh sáng tự nhiên ấm áp và tông màu giả lập phim nhựa dịu nhẹ.",
      },
      link: "https://www.instagram.com/p/DhGgnABk301/?img_index=1",
      previewImage: "images/pre-wedding-preview.png",
      stillImage: "images/Project 15.png",
      clipSrc: "videos/nam-van.mp4",
    },
    {
      role: {
        en: "EDITOR • VFX • COLORIST",
        vi: "DỰNG PHIM • VFX • CHỈNH MÀU",
      },
      title: {
        en: "NO! SHORT FILM",
        vi: "PHIM NGẮN NO!",
      },
      paragraph: {
        en: "An offbeat comedy short film blending tactile stop-motion claymation puppets with digital CGI worlds to tell an absurd, fast-paced story.",
        vi: "Phim ngắn hài hước phá cách, kết hợp giữa tạo hình đất sét stop-motion thủ công và thế giới CGI kỹ thuật số để kể một câu chuyện dồn dập đầy bất ngờ.",
      },
      link: "https://www.instagram.com/p/DdTvbuAq7h-/",
      previewImage: "images/no-preview.png",
      stillImage: "images/Project 16.png",
      clipSrc: "videos/no-short-film.mp4",
    },
    {
      role: {
        en: "DIRECTOR • EDITOR • COLORIST • MIXING AND MASTERING ENGINEER",
        vi: "ĐẠO DIỄN • DỰNG PHIM • CHỈNH MÀU • MIXING & MASTERING",
      },
      title: {
        en: "PERSPECTIVES EP",
        vi: "PERSPECTIVES EP",
      },
      paragraph: {
        en: "A series of five interconnected music visualizers for RON's R&B EP, pairing each track's distinct emotional mood and sonic landscape with its own cohesive visual world.",
        vi: "Chuỗi 5 visualizer kết nối cho EP R&B của RON, đưa cảm xúc và không gian âm thanh riêng biệt của từng ca khúc vào một thế giới thị giác thống nhất.",
      },
      link: "https://youtube.com/playlist?list=PL8HpqqmOnk0wRxoxaTObhkfiiihcNA4zN&si=QAhRGZmfmEYr41jK",
      previewImage: "images/ep-preview.png",
      stillImage: "images/Project 6.png",
      embedUrl: "https://www.youtube-nocookie.com/embed/videoseries?list=PL8HpqqmOnk0wRxoxaTObhkfiiihcNA4zN&autoplay=1&mute=1&controls=0",
    },
    {
      role: {
        en: "SOUND DESIGNER",
        vi: "THIẾT KẾ ÂM THANH",
      },
      title: {
        en: "FRACTURED REALITY",
        vi: "FRACTURED REALITY",
      },
      paragraph: {
        en: "A psychological short animation delving into the unsettling experience of a person trapped inside his own home as familiar spaces distort under sleep paralysis and insomnia.",
        vi: "Phim hoạt hình ngắn tâm lý khai thác cảm giác bất an của một người mắc kẹt trong chính ngôi nhà mình khi không gian quen thuộc bị bóp méo bởi bóng đè và chứng mất ngủ.",
      },
      link: "https://www.instagram.com/p/DAOVZSKyAAN/",
      previewImage: "images/fractured-reality-preview.png",
      stillImage: "images/Project 4.png",
      clipSrc: "videos/fractured-reality.mp4",
    },
    {
      role: {
        en: "VFX COMPOSITOR • EDITOR",
        vi: "GHÉP HÌNH VFX • DỰNG PHIM",
      },
      title: {
        en: "SHORT EXPERIMENTAL VIDEO",
        vi: "VIDEO THỂ NGHIỆM NGẮN",
      },
      paragraph: {
        en: "An experimental visual piece blending surreal compositing, motion tracking, and kinetic visual storytelling.",
        vi: "Tác phẩm thị giác thể nghiệm kết hợp kỹ thuật ghép hình siêu thực, motion tracking và lối kể chuyện chuyển động giàu nhịp điệu.",
      },
      link: "https://www.instagram.com/p/C8kPgjkSwD6/",
      previewImage: "images/short-vfx-preview.png",
      stillImage: "images/Project 5.png",
      clipSrc: "videos/short-experimental.mov",
    },
  ];

  const roleElement = document.getElementById("projectRole");
  const titleElement = document.getElementById("projectTitle");
  const paragraphElement = document.getElementById("projectDescription");
  const clickForMoreLink = document.getElementById("clickForMore");
  let hasInitialized = false;
  let currentSlideIndex = 0;

  function animateTextSwap(element, delayMs) {
    if (!element || prefersReducedMotion() || typeof element.animate !== "function") return;
    element.animate(
      [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ],
      {
        duration: 210,
        delay: delayMs,
        easing: "cubic-bezier(0.23, 1, 0.32, 1)",
        fill: "both",
      }
    );
  }

  function updateSlideContent(realIndex, skipAnim = false) {
    const item = slideContent[realIndex];
    if (!item) return;
    currentSlideIndex = realIndex;
    const lang = getLang();

    if (roleElement) roleElement.textContent = item.role[lang];
    if (titleElement) titleElement.textContent = item.title[lang];
    if (paragraphElement) paragraphElement.textContent = item.paragraph[lang];
    if (clickForMoreLink) {
      clickForMoreLink.href = item.link;
      clickForMoreLink.dataset.previewImage = item.previewImage;
    }

    if (hasInitialized && !skipAnim) {
      animateTextSwap(roleElement, 0);
      animateTextSwap(titleElement, 35);
      animateTextSwap(paragraphElement, 70);
    }
    hasInitialized = true;
  }

  let swiperInstance = null;
  if (typeof Swiper !== "undefined") {
    swiperInstance = new Swiper(".swiper-container", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      loop: true,
      slideToClickedSlide: true,
      slidesPerView: "auto",
      spaceBetween: -24,
      coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 110,
        modifier: 2,
        slideShadows: false,
      },
      keyboard: {
        enabled: true,
      },
      pagination: {
        el: ".swiper-pagination",
        clickable: true,
      },
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
      on: {
        init: function () {
          updateSlideContent(this.realIndex);
        },
        slideChange: function () {
          updateSlideContent(this.realIndex);
        },
      },
    });
  } else {
    updateSlideContent(0, true);
  }

  window.addEventListener("dan:langchange", () => {
    updateSlideContent(currentSlideIndex, true);
  });

  const nextArrow = document.querySelector(".swiper-button-next");
  const prevArrow = document.querySelector(".swiper-button-prev");
  if (nextArrow) nextArrow.addEventListener("click", playClickSound);
  if (prevArrow) prevArrow.addEventListener("click", playClickSound);

  // Clicking the active center slide opens the current project
  document.querySelectorAll(".swiper-slide").forEach((slide) => {
    slide.addEventListener("click", (event) => {
      if (!slide.classList.contains("swiper-slide-active")) {
        playClickSound(event);
        return;
      }
      const idx = swiperInstance ? swiperInstance.realIndex : 0;
      const item = slideContent[idx];
      if (item && item.link) {
        playSoundAndOpenNewTab(event, item.link);
      }
    });
  });

  // Hover preview thumbnail + delayed secondary mini clip screen on fine-pointer devices
  const canHover =
    window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (canHover && clickForMoreLink) {
    const cursorImage = document.createElement("div");
    cursorImage.id = "cursor-image";
    const imgElement = document.createElement("img");
    imgElement.alt = "Project preview thumbnail";
    cursorImage.appendChild(imgElement);
    document.body.appendChild(cursorImage);

    const previewScreen = document.createElement("div");
    previewScreen.id = "preview-screen";
    previewScreen.innerHTML =
      '<div class="preview-screen-bar"><span class="preview-rec"><span class="preview-rec-dot"></span><span>CLIP</span></span><span class="preview-mode"></span></div><div class="preview-screen-stage"></div>';
    document.body.appendChild(previewScreen);

    const screenStage = previewScreen.querySelector(".preview-screen-stage");
    const screenMode = previewScreen.querySelector(".preview-mode");
    let clipTimer = null;
    let clipRequestId = 0;

    const positionPopups = (e) => {
      const gap = 12;
      const imgW = cursorImage.offsetWidth || 260;
      const imgH = cursorImage.offsetHeight || 160;
      const x = Math.min(window.innerWidth - imgW - 12, Math.max(12, e.clientX + 14));
      const y = Math.max(12, e.clientY - imgH - 14);
      cursorImage.style.left = `${x}px`;
      cursorImage.style.top = `${y}px`;

      const scrW = previewScreen.offsetWidth || 290;
      const scrH = previewScreen.offsetHeight || 190;
      const fitsRight = x + imgW + gap + scrW <= window.innerWidth - 12;
      const sx = fitsRight ? x + imgW + gap : Math.max(12, x - scrW - gap);
      const sy = Math.max(12, Math.min(window.innerHeight - scrH - 12, y));
      previewScreen.style.left = `${sx}px`;
      previewScreen.style.top = `${sy}px`;
    };

    const showFallbackStage = (item) => {
      // shortcut: Instagram blocks iframe embeds & file:// blocks YouTube origin; falls back to CRT motion still unless videos/*.mp4 exists
      const still = document.createElement("img");
      still.src = item.stillImage;
      still.alt = item.title[getLang()];
      still.className = "preview-reel-img";
      const scan = document.createElement("div");
      scan.className = "preview-scanlines";

      const canEmbedYoutube = item.embedUrl && window.location.protocol !== "file:";
      if (canEmbedYoutube) {
        screenMode.textContent = "YOUTUBE";
        const iframe = document.createElement("iframe");
        iframe.src = item.embedUrl;
        iframe.allow = "autoplay; encrypted-media";
        iframe.title = item.title[getLang()];
        iframe.addEventListener("load", () => {
          iframe.style.opacity = "1";
        });
        screenStage.replaceChildren(still, scan, iframe);
        return;
      }
      screenMode.textContent = getLang() === "vi" ? "TRÍCH ĐOẠN" : "REEL";
      screenStage.replaceChildren(still, scan);
    };

    const openPreviewScreen = (e) => {
      const item = slideContent[currentSlideIndex];
      if (!item) return;
      const reqId = ++clipRequestId;

      if (!item.clipSrc) {
        showFallbackStage(item);
      } else {
        screenMode.textContent = "VIDEO";
        const still = document.createElement("img");
        still.src = item.stillImage;
        still.alt = item.title[getLang()];
        still.className = "preview-reel-img";

        const video = document.createElement("video");
        video.src = item.clipSrc;
        video.muted = true;
        video.autoplay = true;
        video.loop = true;
        video.playsInline = true;
        video.preload = "metadata";
        video.style.zIndex = "2";
        video.addEventListener("error", () => {
          if (reqId === clipRequestId) showFallbackStage(item);
        });
        // Fallback if browser loads audio-only (unsupported video codec like ProRes .mov)
        video.addEventListener("loadedmetadata", () => {
          if (reqId === clipRequestId && video.videoWidth === 0) {
            showFallbackStage(item);
          }
        });
        const scan = document.createElement("div");
        scan.className = "preview-scanlines";
        scan.style.zIndex = "3";
        screenStage.replaceChildren(still, video, scan);
        video.play().catch(() => {});
      }

      previewScreen.style.display = "block";
      positionPopups(e);
      if (!prefersReducedMotion() && typeof previewScreen.animate === "function") {
        previewScreen.animate(
          [
            { opacity: 0, transform: "scale(0.92) translateY(6px)" },
            { opacity: 1, transform: "scale(1) translateY(0)" },
          ],
          { duration: 180, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
        );
      }
    };

    clickForMoreLink.addEventListener("pointerenter", (e) => {
      const hoverImage = clickForMoreLink.dataset.previewImage;
      if (hoverImage) {
        imgElement.src = hoverImage;
        cursorImage.style.display = "block";
        positionPopups(e);
        if (!prefersReducedMotion() && typeof cursorImage.animate === "function") {
          cursorImage.animate(
            [
              { opacity: 0, transform: "scale(0.92) translateY(6px)" },
              { opacity: 1, transform: "scale(1) translateY(0)" },
            ],
            { duration: 160, easing: "cubic-bezier(0.23, 1, 0.32, 1)" }
          );
        }
      }
      clearTimeout(clipTimer);
      const lastPos = { clientX: e.clientX, clientY: e.clientY };
      clickForMoreLink._lastPos = lastPos;
      clipTimer = setTimeout(() => openPreviewScreen(clickForMoreLink._lastPos), 420);
    });

    clickForMoreLink.addEventListener("pointermove", (e) => {
      clickForMoreLink._lastPos = { clientX: e.clientX, clientY: e.clientY };
      positionPopups(e);
    });

    clickForMoreLink.addEventListener("pointerleave", () => {
      clearTimeout(clipTimer);
      clipRequestId += 1;
      cursorImage.style.display = "none";
      previewScreen.style.display = "none";
      screenStage.replaceChildren();
    });
  }

  if (clickForMoreLink) {
    clickForMoreLink.addEventListener("click", (event) => {
      playSoundAndOpenNewTab(event, clickForMoreLink.href);
    });
  }
});
