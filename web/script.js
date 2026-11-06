/* Vehicle Manager — Landing page scripts */

(function () {
  "use strict";

  // Smooth scroll for anchor links (reduced-motion aware)
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener("click", function (e) {
      var targetId = this.getAttribute("href").slice(1);
      var target = document.getElementById(targetId);
      if (!target) return;

      e.preventDefault();

      var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) {
        target.focus();
        target.scrollIntoView();
        return;
      }

      window.scrollTo({
        top: target.offsetTop - 72,
        behavior: "smooth"
      });

      target.focus();
    });
  });

  // Highlight current section in nav on scroll
  var sections = document.querySelectorAll("section[id]");
  var navLinks = document.querySelectorAll(".nav-links a");

  function onScroll() {
    var scrollY = window.pageYOffset || document.documentElement.scrollTop;

    sections.forEach(function (section) {
      var sectionTop = section.offsetTop - 120;
      var sectionBottom = sectionTop + section.offsetHeight;
      var id = section.getAttribute("id");

      if (scrollY >= sectionTop && scrollY < sectionBottom) {
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
        });
      }
    });
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Announce page load to screen readers
  var announce = document.createElement("div");
  announce.className = "visually-hidden";
  announce.setAttribute("aria-live", "polite");
  announce.textContent =
    "Vehicle Manager landing page. Vehicle management offline, no account or subscription.";
  document.body.insertBefore(announce, document.body.firstChild);
})();
