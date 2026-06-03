(function () {
  "use strict";

  /* Mobile navigation */
  const navToggle = document.querySelector(".nav-toggle");
  const siteNav = document.querySelector(".site-nav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      siteNav.classList.toggle("site-nav--open", !expanded);
    });

    document.addEventListener("click", function (e) {
      if (
        siteNav.classList.contains("site-nav--open") &&
        !siteNav.contains(e.target) &&
        !navToggle.contains(e.target)
      ) {
        navToggle.setAttribute("aria-expanded", "false");
        siteNav.classList.remove("site-nav--open");
      }
    });
  }

  /* Testimonial carousel */
  const carousel = document.querySelector("[data-carousel]");
  if (!carousel) return;

  const track = carousel.querySelector(".testimonial-carousel__track");
  const slides = carousel.querySelectorAll(".testimonial-carousel__slide");
  const prevBtn = carousel.querySelector("[data-carousel-prev]");
  const nextBtn = carousel.querySelector("[data-carousel-next]");
  const dots = carousel.querySelectorAll(".testimonial-carousel__dot");
  const liveRegion = carousel.querySelector("[data-carousel-live]");

  let index = 0;
  const total = slides.length;

  function goTo(i) {
    index = ((i % total) + total) % total;
    track.style.transform = "translateX(-" + index * 100 + "%)";
    dots.forEach(function (dot, d) {
      dot.setAttribute("aria-current", d === index ? "true" : "false");
    });
    if (liveRegion) {
      liveRegion.textContent =
        "Testimonial " + (index + 1) + " of " + total;
    }
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", function () {
      goTo(index - 1);
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", function () {
      goTo(index + 1);
    });
  }

  dots.forEach(function (dot, d) {
    dot.addEventListener("click", function () {
      goTo(d);
    });
  });

  document.addEventListener("keydown", function (e) {
    if (!carousel.contains(document.activeElement)) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    }
  });

  goTo(0);
})();
