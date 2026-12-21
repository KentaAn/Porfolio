(() => {
  const MUTE_KEY = "dan_sfx_muted";
  const LANG_KEY = "dan_lang";
  const clickSound = new Audio("sounds/mixkit-cool-interface-click-tone-2568.wav");
  clickSound.volume = 0.75;

  const hoverSound = new Audio("sounds/tunetank.com_mouse-hover.wav");
  hoverSound.volume = 0.4;

  const I18N = {
    en: {
      "meta.title.home": "Dan — Post-Production & Digital Media Portfolio",
      "meta.title.about": "About — Dan Portfolio",
      "meta.title.projects": "Projects — Dan Portfolio",
      "meta.title.contact": "Contact — Dan Portfolio",
      "common.skip": "Skip to content",
      "nav.home": "/Home",
      "nav.about": "/About",
      "nav.projects": "/Projects",
      "nav.contact": "/Contact",
      "home.welcome": "Welcome to my <br />digital world",
      "home.discipline": "POST-PRODUCTION • VIDEO EDITING • COLOR GRADING • VFX • SOUND DESIGN",
      "home.bubble": "Don't touch me, I'm running DL",
      "home.cta": "Explore my works",
      "about.heading": "About me:",
      "about.bio1":
        "My name is Vo Dinh Duc An (Dan). I’m a Digital Media student at RMIT specializing in Post-Production—focusing on Video Editing, Color Grading, VFX, and Sound Design, with a long-term vision toward film and commercial directing.",
      "about.bio2":
        "My color workflow bridges primary correction and film emulation (referencing Kodak Vision3 in DaVinci Resolve), paired with rhythmic cutting and custom foley.",
      "about.cta": "See selected works",
      "projects.cta": "Click for more",
      "contact.title": "Contact:",
    },
    vi: {
      "meta.title.home": "Dan — Portfolio Hậu kỳ & Truyền thông Số",
      "meta.title.about": "Giới thiệu — Portfolio của Dan",
      "meta.title.projects": "Dự án — Portfolio của Dan",
      "meta.title.contact": "Liên hệ — Portfolio của Dan",
      "common.skip": "Bỏ qua đến nội dung",
      "nav.home": "/Trang chủ",
      "nav.about": "/Giới thiệu",
      "nav.projects": "/Dự án",
      "nav.contact": "/Liên hệ",
      "home.welcome": "Chào mừng đến <br />thế giới số của mình",
      "home.discipline": "HẬU KỲ • DỰNG PHIM • CHỈNH MÀU • VFX • THIẾT KẾ ÂM THANH",
      "home.bubble": "Đừng chạm vào mình, đang chạy DL",
      "home.cta": "Khám phá dự án",
      "about.heading": "Về mình:",
      "about.bio1":
        "Mình là Võ Đình Đức An (Dan), sinh viên ngành Truyền thông Số tại RMIT, chuyên sâu về Hậu kỳ — tập trung vào Dựng phim, Chỉnh màu (Color Grading), Kỹ xảo (VFX) và Thiết kế Âm thanh, với định hướng dài hạn trở thành đạo diễn phim và TVC thương mại.",
      "about.bio2":
        "Quy trình chỉnh màu của mình kết hợp cân chỉnh cơ bản và giả lập chất phim (tham chiếu Kodak Vision3 trên DaVinci Resolve), đi cùng nhịp dựng giàu tiết tấu và âm thanh foley tự thu.",
      "about.cta": "Xem các dự án tiêu biểu",
      "projects.cta": "Xem chi tiết",
      "contact.title": "Liên hệ:",
    },
  };

  function getLang() {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      return saved === "vi" ? "vi" : "en";
    } catch {
      return "en";
    }
  }

  function setLang(lang) {
    const next = lang === "vi" ? "vi" : "en";
    try {
      localStorage.setItem(LANG_KEY, next);
    } catch {
      // Ignore storage errors
    }
    return next;
  }

  function applyLanguage(lang) {
    const active = lang === "vi" ? "vi" : "en";
    const dict = I18N[active];
    document.documentElement.lang = active;

    const titleKey = document.body?.dataset?.titleKey;
    if (titleKey && dict[titleKey]) {
      document.title = dict[titleKey];
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (key && dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      const key = el.getAttribute("data-i18n-html");
      if (key && dict[key] !== undefined) {
        el.innerHTML = dict[key];
      }
    });

    const langToggle = document.getElementById("langToggle");
    if (langToggle) {
      langToggle.setAttribute("aria-pressed", String(active === "vi"));
      langToggle.title =
        active === "vi" ? "Chuyển sang tiếng Anh (English)" : "Chuyển sang tiếng Việt";
      langToggle.querySelectorAll(".lang-opt").forEach((opt) => {
        opt.classList.toggle("is-selected", opt.dataset.lang === active);
      });
    }

    const soundToggle = document.getElementById("soundToggle");
    if (soundToggle) {
      const muted = isMuted();
      soundToggle.textContent =
        active === "vi" ? (muted ? "ÂM: TẮT" : "ÂM: BẬT") : muted ? "SFX: OFF" : "SFX: ON";
      soundToggle.title =
        active === "vi"
          ? muted
            ? "Bật hiệu ứng âm thanh"
            : "Tắt hiệu ứng âm thanh"
          : muted
          ? "Unmute interface sound effects"
          : "Mute interface sound effects";
    }

    window.dispatchEvent(new CustomEvent("dan:langchange", { detail: { lang: active } }));
  }

  function prefersReducedMotion() {
    return (
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function isMuted() {
    try {
      return localStorage.getItem(MUTE_KEY) === "1";
    } catch {
      return false;
    }
  }

  function setMuted(muted) {
    try {
      localStorage.setItem(MUTE_KEY, muted ? "1" : "0");
    } catch {
      // Ignore storage errors in restricted contexts
    }
  }

  function playAudio(audio) {
    if (isMuted()) return;
    try {
      audio.currentTime = 0;
      const playPromise = audio.play();
      if (playPromise && typeof playPromise.catch === "function") {
        playPromise.catch(() => {
          // Ignore autoplay restriction before user interaction
        });
      }
    } catch {
      // Ignore audio errors
    }
  }

  function playClickSound(event) {
    if (event) event.stopPropagation();
    playAudio(clickSound);
  }

  function playHoverSound() {
    playAudio(hoverSound);
  }

  function isModifiedClick(event) {
    return (
      event &&
      (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0)
    );
  }

  function createSquares(initialOpacity = 1) {
    let squareContainer = document.getElementById("square-container");
    if (!squareContainer) {
      squareContainer = document.createElement("div");
      squareContainer.id = "square-container";
      squareContainer.setAttribute("aria-hidden", "true");
      document.body.appendChild(squareContainer);
    }
    squareContainer.innerHTML = "";

    const numCols = 20;
    const squareSize = Math.ceil(window.innerWidth / numCols);
    const numRows = Math.ceil(window.innerHeight / squareSize) + 1;
    const totalSquares = numCols * numRows;

    const fragment = document.createDocumentFragment();
    const squares = [];

    for (let i = 0; i < totalSquares; i++) {
      const square = document.createElement("div");
      square.classList.add("square");
      square.style.opacity = String(initialOpacity);
      fragment.appendChild(square);
      squares.push(square);
    }

    squareContainer.appendChild(fragment);
    return { squareContainer, squares };
  }

  function shuffleArray(arr) {
    const copy = arr.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  // Exact 20-col GSAP random pixel square transition on page enter
  function animateSquares() {
    const existing = document.getElementById("square-container");
    if (!existing) return;

    const { squareContainer, squares } = createSquares(1);

    if (typeof gsap !== "undefined") {
      gsap.to(squares, {
        opacity: 0,
        duration: 0.2,
        ease: "power2.inOut",
        stagger: {
          amount: 1.5,
          from: "random",
        },
        onComplete: () => {
          squareContainer.remove();
        },
      });
      return;
    }

    // Fallback when offline / GSAP unavailable
    const shuffled = shuffleArray(squares);
    let completed = 0;
    shuffled.forEach((sq, index) => {
      const delay = Math.round((index / shuffled.length) * 1500);
      if (typeof sq.animate === "function") {
        const anim = sq.animate([{ opacity: 1 }, { opacity: 0 }], {
          duration: 200,
          delay,
          easing: "ease-in-out",
          fill: "forwards",
        });
        anim.onfinish = () => {
          completed += 1;
          if (completed === shuffled.length) squareContainer.remove();
        };
      } else {
        setTimeout(() => {
          sq.style.opacity = "0";
          completed += 1;
          if (completed === shuffled.length) squareContainer.remove();
        }, delay);
      }
    });
  }

  // Matching reverse random pixel square fill when navigating between pages
  function runSquareExit(onDone) {
    const { squares } = createSquares(0);

    if (typeof gsap !== "undefined") {
      gsap.to(squares, {
        opacity: 1,
        duration: 0.16,
        ease: "power2.inOut",
        stagger: {
          amount: 0.45,
          from: "random",
        },
        onComplete: onDone,
      });
      return;
    }

    const shuffled = shuffleArray(squares);
    shuffled.forEach((sq, index) => {
      const delay = Math.round((index / shuffled.length) * 450);
      if (typeof sq.animate === "function") {
        sq.animate([{ opacity: 0 }, { opacity: 1 }], {
          duration: 160,
          delay,
          easing: "ease-in-out",
          fill: "forwards",
        });
      } else {
        sq.style.opacity = "1";
      }
    });
    setTimeout(onDone, 620);
  }

  let isNavigating = false;

  function playSoundAndNavigate(event, url) {
    if (!url) return;
    if (isModifiedClick(event)) return;
    event.preventDefault();
    if (isNavigating) return;
    isNavigating = true;
    playClickSound(event);
    runSquareExit(() => {
      window.location.href = url;
    });
  }

  function playSoundAndOpenNewTab(event, url) {
    if (!url || url === "#") return;
    if (isModifiedClick(event)) return;
    event.preventDefault();
    playClickSound(event);
    setTimeout(() => {
      window.open(url, "_blank", "noopener,noreferrer");
    }, isMuted() ? 0 : 110);
  }

  function initSoundToggle() {
    const toggle = document.getElementById("soundToggle");
    if (!toggle) return;

    const syncUI = () => {
      const muted = isMuted();
      const lang = getLang();
      toggle.setAttribute("aria-pressed", String(!muted));
      toggle.textContent =
        lang === "vi" ? (muted ? "ÂM: TẮT" : "ÂM: BẬT") : muted ? "SFX: OFF" : "SFX: ON";
      toggle.title =
        lang === "vi"
          ? muted
            ? "Bật hiệu ứng âm thanh"
            : "Tắt hiệu ứng âm thanh"
          : muted
          ? "Unmute interface sound effects"
          : "Mute interface sound effects";
    };

    syncUI();

    toggle.addEventListener("click", () => {
      const nextMuted = !isMuted();
      setMuted(nextMuted);
      syncUI();
      if (!nextMuted) {
        playClickSound();
      }
    });
  }

  function initLangToggle() {
    const langToggle = document.getElementById("langToggle");
    const active = getLang();
    applyLanguage(active);

    if (!langToggle) return;
    langToggle.addEventListener("click", (event) => {
      playClickSound(event);
      const next = setLang(getLang() === "en" ? "vi" : "en");
      applyLanguage(next);
    });
  }

  function initNavigation() {
    const burgerMenu = document.getElementById("burgerMenu");
    const navLinks = document.getElementById("navLinks");
    const logo = document.getElementById("logo");

    if (logo && logo.tagName === "A") {
      logo.addEventListener("click", (event) => {
        const href = logo.getAttribute("href");
        if (href) playSoundAndNavigate(event, href);
      });
    }

    if (navLinks) {
      const navItems = navLinks.querySelectorAll("a");
      navItems.forEach((item) => {
        item.addEventListener("click", (event) => {
          const href = item.getAttribute("href");
          if (href) {
            if (navLinks.classList.contains("show")) {
              navLinks.classList.remove("show");
              if (burgerMenu) burgerMenu.setAttribute("aria-expanded", "false");
            }
            playSoundAndNavigate(event, href);
          }
        });
      });
    }

    if (burgerMenu && navLinks) {
      burgerMenu.addEventListener("click", (event) => {
        event.stopPropagation();
        playClickSound(event);
        const isOpen = navLinks.classList.toggle("show");
        burgerMenu.setAttribute("aria-expanded", String(isOpen));
      });

      document.addEventListener("click", (event) => {
        if (
          navLinks.classList.contains("show") &&
          !navLinks.contains(event.target) &&
          !burgerMenu.contains(event.target)
        ) {
          navLinks.classList.remove("show");
          burgerMenu.setAttribute("aria-expanded", "false");
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && navLinks.classList.contains("show")) {
          navLinks.classList.remove("show");
          burgerMenu.setAttribute("aria-expanded", "false");
          burgerMenu.focus();
        }
      });
    }
  }

  // Clear stuck exit overlay when returning via browser Back/Forward cache
  window.addEventListener("pageshow", (event) => {
    isNavigating = false;
    if (event.persisted) {
      const container = document.getElementById("square-container");
      if (container) container.remove();
    }
  });

  window.DanPortfolio = {
    playClickSound,
    playHoverSound,
    playSoundAndNavigate,
    playSoundAndOpenNewTab,
    prefersReducedMotion,
    getLang,
  };

  window.addEventListener("DOMContentLoaded", () => {
    animateSquares();
    initLangToggle();
    initSoundToggle();
    initNavigation();
  });
})();
