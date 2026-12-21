/* ==========================================================================
   SITE SCRIPTS
   --------------------------------------------------------------------------
     1. Menu button (tablet + phone)
     2. Click-to-copy color swatches
     3. Fill in links from js/links.js
     4. Footer "garage door" reveal
     5. Logo motion video (respects "reduce motion"; click to pause)
     6. Fade-in on scroll for pictures and cards
     7. Color combinations pop in (Color page)
   No libraries needed.
   ========================================================================== */

(function () {
  "use strict";

  /* 1. MENU BUTTON -------------------------------------------------------- */

  var trigger = document.querySelector(".menu-trigger");
  var menu = document.getElementById("site-nav");

  function setMenu(open) {
    if (!trigger || !menu) return;
    trigger.setAttribute("aria-expanded", open ? "true" : "false");
    trigger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);

    if (open) {
      // Move keyboard focus into the menu
      var first = menu.querySelector(".nav__link");
      if (first) setTimeout(function () { first.focus(); }, 50);
    }
  }

  if (trigger && menu) {
    trigger.addEventListener("click", function () {
      setMenu(trigger.getAttribute("aria-expanded") !== "true");
    });

    // Close when a link is chosen
    menu.addEventListener("click", function (e) {
      if (e.target.closest(".nav__link")) setMenu(false);
    });

    // Close with the Esc key, and return focus to the button
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && trigger.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        trigger.focus();
      }
    });

    // If the window grows back to desktop size, reset the menu
    window.matchMedia("(min-width: 1025px)").addEventListener("change", function (e) {
      if (e.matches) setMenu(false);
    });
  }


  /* 2. CLICK TO COPY ------------------------------------------------------
     Any element with data-copy="..." copies that text when clicked.
     Its tooltip (.swatch__tooltip) briefly reads "Copied!".            */

  var announcer = document.getElementById("copy-status"); // for screen readers

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    // Fallback for older browsers / non-https previews
    return new Promise(function (resolve, reject) {
      var field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      try {
        document.execCommand("copy") ? resolve() : reject();
      } catch (err) {
        reject(err);
      }
      document.body.removeChild(field);
    });
  }

  document.querySelectorAll("[data-copy]").forEach(function (el) {
    var tooltip = el.querySelector(".swatch__tooltip");
    var original = tooltip ? tooltip.textContent : "";
    var timer;

    el.addEventListener("click", function () {
      var value = el.getAttribute("data-copy");
      copyText(value).then(function () {
        if (tooltip) tooltip.textContent = "Copied!";
        el.classList.add("is-copied");
        if (announcer) announcer.textContent = "Copied " + value;
        clearTimeout(timer);
        timer = setTimeout(function () {
          if (tooltip) tooltip.textContent = original;
          el.classList.remove("is-copied");
        }, 1600);
      }).catch(function () {
        if (tooltip) tooltip.textContent = value; // at least show it
      });
    });
  });


  /* 3. LINKS FROM js/links.js -------------------------------------------- */

  var links = window.SITE_LINKS || {};

  // Extra words read out by screen readers only
  function addHiddenText(el, text) {
    var span = document.createElement("span");
    span.className = "visually-hidden";
    span.textContent = text;
    el.appendChild(span);
  }

  document.querySelectorAll("[data-link]").forEach(function (a) {
    var url = links[a.getAttribute("data-link")];
    if (url && url !== "#") {
      a.href = url;
      // Outside links open in a new tab
      if (/^https?:\/\//.test(url)) {
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        addHiddenText(a, " (opens in a new tab)");
      }
    } else {
      a.href = "#";
      a.title = "Link coming soon";
      a.setAttribute("aria-disabled", "true");
      addHiddenText(a, " (link coming soon)");
      a.addEventListener("click", function (e) { e.preventDefault(); });
    }
  });


  /* 4. FOOTER REVEAL ------------------------------------------------------
     As the footer is uncovered, --reveal goes from 0 (hidden) to 1
     (fully shown). The CSS uses it to fade in and grow the logo.        */

  var footer = document.querySelector(".footer");
  var logo = footer && footer.querySelector(".footer__logo");
  var calm = window.matchMedia("(prefers-reduced-motion: reduce)");
  var ticking = false;

  function updateReveal() {
    ticking = false;
    if (!footer || !logo) return;
    // The page content's bottom edge is the "door". The logo starts
    // appearing as the door passes just below it, and is fully shown
    // once the door clears its top edge.
    var content = document.getElementById("content");
    var door = content.getBoundingClientRect().bottom;
    var box = logo.getBoundingClientRect();
    // offsetHeight is the logo's full size, ignoring the scale animation
    var h = logo.offsetHeight;
    var center = box.top + box.height / 2;
    var top = center - h / 2;
    var bottom = center + h / 2 + 40;
    var p = Math.min(Math.max((bottom - door) / (bottom - top), 0), 1);
    // Ease out so it settles gently at the end
    p = 1 - Math.pow(1 - p, 2);
    logo.style.setProperty("--reveal", calm.matches ? 1 : p.toFixed(3));
  }

  function onScroll() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(updateReveal);
    }
  }

  if (footer && logo) {
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    updateReveal();
  }


  /* 5. LOGO MOTION VIDEO --------------------------------------------------
     People who turn on "reduce motion" see a still frame instead of the
     loop. If the MP4 is missing, the dark panel behind it stays visible. */

  document.querySelectorAll(".motion__video").forEach(function (video) {
    function applyMotionSetting() {
      if (calm.matches) {
        video.removeAttribute("autoplay");
        video.pause();
      } else {
        var playing = video.play();
        if (playing && playing.catch) playing.catch(function () {});
      }
    }
    applyMotionSetting();
    calm.addEventListener("change", applyMotionSetting);

    // Click, Enter or Space pauses and plays the loop (moving content
    // should always be stoppable). Uses the site's normal focus ring.
    video.tabIndex = 0;
    video.setAttribute("role", "button");
    function syncLabel() {
      video.setAttribute("aria-label", "Pear Suite logo animation. " +
        (video.paused ? "Paused, press to play" : "Playing, press to pause"));
    }
    function toggle() {
      if (video.paused) { var p = video.play(); if (p && p.catch) p.catch(function () {}); }
      else video.pause();
    }
    video.addEventListener("click", toggle);
    video.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); toggle(); }
    });
    video.addEventListener("play", syncLabel);
    video.addEventListener("pause", syncLabel);
    syncLabel();

    video.addEventListener("error", function () { video.hidden = true; }, true);
  });

  /* 6. FADE IN ON SCROLL --------------------------------------------------
     Pictures and cards fade up (or just fade in, for big full-width ones)
     as they scroll into view. Items in the same grid follow one another.
     To add or remove something, edit the two lists below.
     Nothing is hidden if this script doesn't run, or for people who turn
     on "reduce motion". */

  var FADE_UP = ".tile, .swatch, .photo, .example, .template-card, " +
                ".social-grid img, .icon-grid li, .dont-grid > li, " +
                ".icon-card, .builder";
  var FADE_IN = ".photo--hero, .motion, .diagram, .hierarchy";

  if ("IntersectionObserver" in window && !calm.matches) {
    var items = [];
    document.querySelectorAll(FADE_UP + ", " + FADE_IN).forEach(function (el) {
      // Skip anything inside another animated item
      var parent = el.parentElement && el.parentElement.closest(FADE_UP + ", " + FADE_IN);
      if (parent) return;
      el.classList.add("reveal");
      if (el.matches(FADE_IN)) el.classList.add("reveal--fade");
      items.push(el);
    });

    var seen = new IntersectionObserver(function (entries) {
      var batch = 0;
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        // Stagger items that appear together (max 0.3s)
        entry.target.style.transitionDelay = Math.min(batch * 0.08, 0.3) + "s";
        entry.target.classList.add("is-visible");
        // When done, hand the element back to its own hover effects
        entry.target.addEventListener("transitionend", function done(e) {
          if (e.target !== entry.target || e.propertyName !== "opacity") return;
          entry.target.classList.remove("reveal", "reveal--fade", "is-visible");
          entry.target.style.transitionDelay = "";
          entry.target.removeEventListener("transitionend", done);
        });
        batch++;
        seen.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.12 });

    items.forEach(function (el) { seen.observe(el); });
  }

  /* 7. COLOR COMBINATIONS POP IN -----------------------------------------
     When the grid scrolls into view, each circle pops from 0 to full size
     with a small overshoot, and its square turns in just behind it. */

  var comboGrids = document.querySelectorAll(".combo-grid");
  if (comboGrids.length && "IntersectionObserver" in window && !calm.matches) {
    var comboSeen = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        comboSeen.unobserve(entry.target);
      });
    }, { threshold: 0.3 });

    comboGrids.forEach(function (grid) {
      grid.querySelectorAll(".combo").forEach(function (combo, i) {
        combo.style.setProperty("--n", i);
      });
      grid.classList.add("combo-grid--animate");
      comboSeen.observe(grid);
    });
  }
})();
