(function () {
  "use strict";

  var nav = document.getElementById("siteNav");
  var navLinks = document.getElementById("navLinks");
  var navToggle = document.getElementById("navToggle");
  var toTopBtn = document.getElementById("toTop");
  var links = document.querySelectorAll(".nav-link");
  var sections = document.querySelectorAll("main section[id]");
  var scrollProgress = document.getElementById("scrollProgress");
  var heroSection = document.getElementById("home");
  var heroBlob = document.querySelector(".hero__blob");
  var heroRings = document.querySelectorAll(".hero__ring");
  var prefersReducedMotionGlobal = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* ---- Sticky nav shadow + scroll progress + hero parallax on scroll ---- */
  function onScroll() {
    var scrolled = window.scrollY > 12;
    nav.classList.toggle("is-scrolled", scrolled);
    toTopBtn.classList.toggle("is-visible", window.scrollY > 600);

    if (scrollProgress) {
      var docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = pct + "%";
    }

    if (
      !prefersReducedMotionGlobal &&
      heroSection &&
      heroBlob &&
      window.scrollY < window.innerHeight * 1.2
    ) {
      var shift = window.scrollY * 0.12;
      heroBlob.style.transform = "translateY(" + shift + "px)";
    }
  }
  document.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---- Mobile menu toggle ---- */
  function closeMenu() {
    navLinks.classList.remove("is-open");
    navToggle.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  }
  navToggle.addEventListener("click", function () {
    var isOpen = navLinks.classList.toggle("is-open");
    navToggle.classList.toggle("is-open", isOpen);
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  links.forEach(function (link) {
    link.addEventListener("click", closeMenu);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeMenu();
  });

  /* ---- Active section indicator ---- */
  if ("IntersectionObserver" in window) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var id = entry.target.getAttribute("id");
            links.forEach(function (link) {
              link.classList.toggle(
                "is-active",
                link.getAttribute("href") === "#" + id
              );
            });
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );
    sections.forEach(function (s) {
      navObserver.observe(s);
    });
  }

  /* ---- Scroll reveal ---- */
  var revealEls = document.querySelectorAll(
    ".reveal, .reveal-scale, .reveal-left, .reveal-right"
  );
  if ("IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach(function (el) {
      revealObserver.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* ---- Subtle parallax tilt on the hero art (desktop, pointer-fine only) ---- */
  var heroArt = document.getElementById("heroArt");
  var prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  var hasFinePointer = window.matchMedia("(pointer: fine)").matches;
  if (heroArt && hasFinePointer && !prefersReducedMotion) {
    var rect = null;
    heroArt.addEventListener("mouseenter", function () {
      rect = heroArt.getBoundingClientRect();
    });
    heroArt.addEventListener("mousemove", function (e) {
      if (!rect) rect = heroArt.getBoundingClientRect();
      var relX = (e.clientX - rect.left) / rect.width - 0.5;
      var relY = (e.clientY - rect.top) / rect.height - 0.5;
      var rotY = relX * 10;
      var rotX = relY * -10;
      heroArt.style.transform =
        "perspective(900px) rotateX(" + rotX + "deg) rotateY(" + rotY + "deg)";
    });
    heroArt.addEventListener("mouseleave", function () {
      heroArt.style.transform = "";
    });
  }

  /* ---- Timeline draw-in line ---- */
  var timelines = document.querySelectorAll(".timeline");
  if ("IntersectionObserver" in window && timelines.length) {
    var timelineObserver = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    timelines.forEach(function (t) {
      timelineObserver.observe(t);
    });
  } else {
    timelines.forEach(function (t) {
      t.classList.add("is-visible");
    });
  }

  /* ---- Achievement count-up ---- */
  var countEl = document.getElementById("achieveCount");
  if (countEl) {
    var target = parseInt(countEl.getAttribute("data-target"), 10) || 0;
    var runCountUp = function () {
      if (prefersReducedMotionGlobal) {
        countEl.textContent = target;
        return;
      }
      var start = null;
      var duration = 1400;
      function step(ts) {
        if (!start) start = ts;
        var progress = Math.min((ts - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        countEl.textContent = Math.round(eased * target);
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };
    if ("IntersectionObserver" in window) {
      var countObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              runCountUp();
              obs.disconnect();
            }
          });
        },
        { threshold: 0.4 }
      );
      countObserver.observe(countEl.closest(".achieve-card"));
    } else {
      countEl.textContent = target;
    }
  }

  /* ---- Back to top ---- */
  toTopBtn.addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---- Contact form (front-end only demo) ---- */
  var form = document.getElementById("contactForm");
  var formNote = document.getElementById("formNote");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      formNote.classList.add("is-visible");
      form.reset();
    });
  }
})();
