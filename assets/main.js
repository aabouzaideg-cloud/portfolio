/* Portfolio — interaction layer (no dependencies) */
(function () {
  "use strict";

  /* ---------- Sticky nav state ---------- */
  var nav = document.getElementById("nav");
  if (nav) {
    var onScroll = function () {
      nav.setAttribute("data-scrolled", window.scrollY > 24 ? "true" : "false");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Scroll reveal ---------- */
  var revealables = document.querySelectorAll("[data-reveal]");
  if ("IntersectionObserver" in window && revealables.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-in");
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 }
    );
    revealables.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i * 60, 240) + "ms";
      io.observe(el);
    });
  } else {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* Safety net: after a moment, reveal anything still hidden so content
     can never be trapped behind a failed observer. */
  window.setTimeout(function () {
    revealables.forEach(function (el) { el.classList.add("is-in"); });
  }, 2000);

  /* ---------- Work filters ---------- */
  var chips = Array.prototype.slice.call(document.querySelectorAll("[data-filter]"));
  var cards = Array.prototype.slice.call(document.querySelectorAll("#work-grid .card"));

  if (chips.length && cards.length) {
    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        var filter = chip.getAttribute("data-filter");

        chips.forEach(function (c) {
          c.setAttribute("aria-pressed", c === chip ? "true" : "false");
        });

        cards.forEach(function (card) {
          var cats = (card.getAttribute("data-cat") || "").split(/\s+/);
          var match = filter === "all" || cats.indexOf(filter) > -1;

          if (match) {
            card.hidden = false;
            card.style.transition = "none";
            card.style.opacity = "0";
            card.style.transform = "translateY(10px)";
            // force reflow so the transition always plays
            void card.offsetHeight;
            card.style.transition = "";
            card.style.opacity = "";
            card.style.transform = "";
          } else {
            card.hidden = true;
          }
        });
      });
    });
  }

  /* ---------- Numeric count-up for hero metrics ---------- */
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var numbers = document.querySelectorAll(".metric__value");
  if (!reduced && numbers.length && "IntersectionObserver" in window) {
    var countObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        countObserver.unobserve(el);

        var target = parseInt(el.textContent.replace(/[^\d]/g, ""), 10);
        if (!target || target > 5000) return;

        var small = el.querySelector("small");
        var start = performance.now();
        var duration = 1100;

        var tick = function (now) {
          var p = Math.min((now - start) / duration, 1);
          var eased = 1 - Math.pow(1 - p, 3);
          var value = Math.round(target * eased).toLocaleString("en-US");
          el.firstChild.nodeValue = value;
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      });
    }, { threshold: 0.5 });

    numbers.forEach(function (el) { countObserver.observe(el); });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
