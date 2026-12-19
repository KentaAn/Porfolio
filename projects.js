window.addEventListener("DOMContentLoaded", () => {
  // Animations
  gsap.from(".projects-section", {
    opacity: 0,
    duration: 1,
    ease: "power2.out"
  });

  // Swiper Init
  initializeSwiper();

  // Sound Effects
  const clickSound = new Audio("sounds/mixkit-cool-interface-click-tone-2568.wav");
  const hoverSound = new Audio("sounds/tunetank.com_mouse-hover.wav");
  clickSound.volume = 0.5;
  hoverSound.volume = 0.2;

  function playClick() { clickSound.currentTime = 0; clickSound.play().catch(e => { }); }
  function playHover() { hoverSound.currentTime = 0; hoverSound.play().catch(e => { }); }

  document.querySelectorAll("a, button, .project-card").forEach(el => {
    el.addEventListener("click", playClick);
    el.addEventListener("mouseenter", playHover);
  });

  // Mobile Menu
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const navLinks = document.querySelector(".nav-links");
  if (mobileBtn && navLinks) {
    mobileBtn.addEventListener("click", () => {
      const isFlex = getComputedStyle(navLinks).display === 'flex';
      if (isFlex && navLinks.classList.contains('mobile-active')) {
        navLinks.style.display = 'none';
        navLinks.classList.remove('mobile-active');
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '80px';
        navLinks.style.right = '20px';
        navLinks.style.background = 'rgba(20, 20, 20, 0.95)';
        navLinks.style.padding = '2rem';
        navLinks.style.borderRadius = '20px';
        navLinks.style.border = '1px solid rgba(255,255,255,0.1)';
        navLinks.style.zIndex = '1000';
        navLinks.classList.add('mobile-active');
      }
    });
  }
});

function initializeSwiper() {
  var swiper = new Swiper(".swiper-container", {
    effect: "coverflow",
    grabCursor: true,
    centeredSlides: true,
    loop: true,
    slidesPerView: "auto",
    spaceBetween: 0,
    coverflowEffect: {
      rotate: 0,
      stretch: 0,
      depth: 100,
      modifier: 2.5,
      slideShadows: false,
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

  function updateSlideContent(realIndex) {
    const slideContent = [
      {
        role: "COLORIST • EDITOR • VFX • MIXING",
        title: "BẠN ZAII / BOYFRIEND WANNABE (MV)",
        paragraph: "Conceptualized visual treatment, executed offline/online editing, VFX compositing, Kodak Vision3-inspired color grading, and early demo audio mixing.",
        link: "https://www.youtube.com/watch?v=EeuRCN5Yass"
      },
      {
        role: "COLORIST • FILM EMULATION",
        title: "NAM&VAN PRE-WEDDING DOCUMENTARY",
        paragraph: "Primary/secondary color correction, skin-tone balancing, and shot matching across multi-camera footage with an organic film-emulated look in DaVinci Resolve.",
        link: "https://www.instagram.com/p/DhGgnABk301/?img_index=1"
      },
      {
        role: "EDITOR • VFX COMPOSITOR • COLORIST",
        title: "NO! (CLAYMATION & CGI SHORT FILM)",
        paragraph: "Edited comedic pacing, performed frame-by-frame puppet rotoscoping and CGI compositing in After Effects, and graded final sequences to blend physical clay with CGI.",
        link: "https://www.instagram.com/p/DdTvbuAq7h-/"
      },
      {
        role: "VISUAL DIRECTOR • EDITOR • COLORIST • MIX/MASTER",
        title: "PERSPECTIVES (5-TRACK EP BY RON)",
        paragraph: "Directed, edited, and color graded 5 cohesive music visualizers alongside complete audio mixing and mastering across the entire R&B EP.",
        link: "https://www.youtube.com/watch?v=JkRStGmAwHg"
      },
      {
        role: "SOUND DESIGNER",
        title: "FRACTURED REALITY (SHORT ANIMATION)",
        paragraph: "Synthesized custom foley, atmospheric textures, and narrative sound effects from scratch to heighten psychological tension in a sleep-paralysis short film.",
        link: "https://www.instagram.com/p/DAOVZSKyAAN/"
      },
      {
        role: "VFX COMPOSITOR • EDITOR",
        title: "SHORT EXPERIMENTAL VIDEO",
        paragraph: "A short VFX piece blending motion tracking, seamless compositing, and rhythmic visual storytelling.",
        link: "https://www.instagram.com/p/C8kPgjkSwD6/"
      }
    ];

    const roleParams = document.getElementById("project-role");
    const titleParams = document.getElementById("project-title");
    const descParams = document.getElementById("project-desc");
    const linkParams = document.getElementById("project-link");

    if (slideContent[realIndex]) {
      if (roleParams) roleParams.textContent = slideContent[realIndex].role;
      if (titleParams) titleParams.textContent = slideContent[realIndex].title;
      if (descParams) descParams.innerHTML = slideContent[realIndex].paragraph;
      if (linkParams) linkParams.href = slideContent[realIndex].link;

      gsap.from([roleParams, titleParams, descParams], {
        opacity: 0,
        y: 10,
        duration: 0.3,
        ease: "power2.out"
      });
    }
  }
}