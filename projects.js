window.addEventListener("DOMContentLoaded", () => {
  const squareContainer = document.getElementById("square-container");
  const numCols = 20;
  const squareSize = Math.ceil(window.innerWidth / numCols);
  const numRows = Math.ceil(window.innerHeight / squareSize);
  const totalSquares = numCols * numRows;

  let squares = [];

  initializeSwiper();

  const clickSound = new Audio(
    "sounds/mixkit-cool-interface-click-tone-2568.wav"
  );
  clickSound.volume = 1.0;

  function playClickSound(event) {
    clickSound.currentTime = 0;
    clickSound.play().catch((error) => {
      console.error("Sound play error:", error);
    });
  }

  function playSoundAndOpenNewTab(event, url) {
    event.preventDefault();
    playClickSound(event);
    setTimeout(() => {
      window.open(url, "_blank");
    }, 300);
  }

  function playSoundAndNavigate(event, url) {
    event.preventDefault();
    playClickSound(event);
    setTimeout(() => {
      window.location.href = url;
    }, 300);
  }

  function createSquares() {
    for (let i = 0; i < totalSquares; i++) {
      const square = document.createElement("div");
      square.classList.add("square");
      square.style.width = squareSize + "px";
      square.style.height = squareSize + "px";
      squareContainer.appendChild(square);
      squares.push(square);
    }
  }

  function animateSquares() {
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
  }

  function initializeSwiper() {
    var swiper = new Swiper(".swiper-container", {
      effect: "coverflow",
      grabCursor: true,
      centeredSlides: true,
      loop: true,
      slidesPerView: "auto",
      spaceBetween: -70,
      coverflowEffect: {
        rotate: 0,
        stretch: 0,
        depth: 100,
        modifier: 2.5,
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
        slideChangeTransitionEnd: function () {
          updateSlideContent(this.realIndex);
        },
      },
    });

    const nextArrow = document.querySelector(".swiper-button-next");
    const prevArrow = document.querySelector(".swiper-button-prev");

    if (nextArrow) {
      nextArrow.addEventListener("click", playClickSound);
    }
    if (prevArrow) {
      prevArrow.addEventListener("click", playClickSound);
    }

    function updateSlideContent(realIndex) {
      const slideContent = [
        {
          role: "COLORIST • EDITOR • VFX • MIXING AND MASTERING ENGINEER",
          title: "BẠN ZAII (VISUALIZER)",
          paragraph:
            "A playful rap music video by the two artists, DAN & NAMMVEE, capturing the awkward charm of a hopeless romantic trying too hard to impress, all wrapped in punchy visual transitions.",
          link: "https://youtu.be/EeuRCN5Yass",
          previewImage: "images/ban-zaiii-preview.png",
        },
        {
          role: "COLORIST",
          title: "NAM&VAN DOCUMENTARY",
          paragraph:
            "An intimate pre-wedding documentary chronicling quiet, unscripted moments of affection, set against warm natural light and soft, film-emulated tones.",
          link: "https://www.instagram.com/p/DhGgnABk301/?img_index=1",
          previewImage: "images/pre-wedding-preview.png",
        },
        {
          role: "EDITOR • VFX • COLORIST",
          title: "NO! SHORT FILM",
          paragraph:
            "An offbeat comedy short film blending tactile stop-motion claymation puppets with digital CGI worlds to tell an absurd, fast-paced story.",
          link: "https://www.instagram.com/p/DdTvbuAq7h-/",
          previewImage: "images/no-preview.png",
        },
        {
          role: "DIRECTOR • EDITOR • COLORIST • MIXING AND MASTERING ENGINEER",
          title: "PERSPECTIVES EP",
          paragraph:
            "A series of five interconnected music visualizers for RON's R&B EP, pairing each track's distinct emotional mood and sonic landscape with its own cohesive visual world.",
          link: "https://youtube.com/playlist?list=PL8HpqqmOnk0wRxoxaTObhkfiiihcNA4zN&si=QAhRGZmfmEYr41jK",
          previewImage: "images/ep-preview.png",
        },
        {
          role: "SOUND DESIGNER",
          title: "FRACTURED REALITY",
          paragraph:
            "A psychological short animation delving into the unsettling experience of a person trapped inside his own home as familiar spaces distort under sleep paralysis and insomnia.",
          link: "https://www.instagram.com/p/DAOVZSKyAAN/",
          previewImage: "images/fractured-reality-preview.png",
        },
        {
          role: "VFX COMPOSITOR • EDITOR",
          title: "SHORT EXPERIMENTAL VIDEO",
          paragraph:
            "An experimental visual piece blending surreal compositing, motion tracking, and kinetic visual storytelling.",
          link: "https://www.instagram.com/p/C8kPgjkSwD6/",
          previewImage: "images/short-vfx-preview.png",
        },
      ];

      const roleElement = document.getElementById("projectRole");
      const titleElement = document.querySelector(".game-hong");
      const paragraphElement = document.querySelector(".games-have-always");
      const clickForMoreLink = document.querySelector("#clickForMore");

      if (slideContent[realIndex]) {
        if (roleElement) roleElement.textContent = slideContent[realIndex].role;
        titleElement.textContent = slideContent[realIndex].title;
        paragraphElement.innerHTML = slideContent[realIndex].paragraph;
        clickForMoreLink.href = slideContent[realIndex].link;
        clickForMoreLink.dataset.previewImage =
          slideContent[realIndex].previewImage;
      }

      titleElement.style.display = "flex";
      paragraphElement.style.display = "flex";
      clickForMoreLink.style.display = "flex";
    }
  }

  const cursorImage = document.createElement("div");
  cursorImage.id = "cursor-image";
  cursorImage.style.position = "absolute";
  cursorImage.style.display = "none";
  cursorImage.style.pointerEvents = "none";
  cursorImage.style.width = "250px";
  cursorImage.style.height = "auto";
  cursorImage.style.zIndex = "9999";

  const imgElement = document.createElement("img");
  cursorImage.appendChild(imgElement);
  document.body.appendChild(cursorImage);

  const clickForMoreLinks = document.querySelectorAll("#clickForMore");

  clickForMoreLinks.forEach((link) => {
    link.addEventListener("pointerenter", (e) => {
      const hoverImage = link.dataset.previewImage;
      if (hoverImage) {
        imgElement.src = hoverImage;
        cursorImage.style.display = "block";
      }
    });

    link.addEventListener("pointermove", (e) => {
      cursorImage.style.left = e.pageX + 10 + "px";
      cursorImage.style.top = e.pageY - cursorImage.offsetHeight - 10 + "px";
    });

    link.addEventListener("pointerleave", () => {
      cursorImage.style.display = "none";
    });

    link.addEventListener("click", (event) => {
      const href = link.href;
      playSoundAndOpenNewTab(event, href);
    });
  });

  createSquares();
  animateSquares();

  const logo = document.getElementById("logo");
  if (logo) {
    function animateLogoColor() {
      const colors = [
        "#ff0000",
        "#00ff00",
        "#0000ff",
        "#ff00ff",
        "#00ffff",
        "#ffff00",
      ];
      gsap.to(logo, {
        duration: 3,
        repeat: -1,
        ease: "linear",
        onUpdate: function () {
          const colorIndex = Math.floor(this.progress() * colors.length);
          logo.style.color = colors[colorIndex % colors.length];
        },
      });
    }
    animateLogoColor();

    logo.addEventListener("click", function (event) {
      playSoundAndNavigate(event, "index.html");
    });
  }

  const burgerMenu = document.getElementById("burgerMenu");
  const navLinks = document.getElementById("navLinks");

  if (burgerMenu && navLinks) {
    burgerMenu.addEventListener("click", (event) => {
      playClickSound(event);
      navLinks.classList.toggle("show");
    });

    const navItems = navLinks.querySelectorAll("a");
    navItems.forEach((item) => {
      item.addEventListener("click", (event) => {
        const href = item.href;
        playSoundAndNavigate(event, href);
      });
    });
  }
});



