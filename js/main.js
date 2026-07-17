/* Cadence — landing interactions */
(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Theme toggle (onyx <-> paper) ---------- */
  var body = document.body;
  var themeBtn = document.getElementById("theme-toggle");
  var stored = null;
  try { stored = localStorage.getItem("cadence.theme"); } catch (e) {}
  if (stored === "paper" || stored === "onyx") {
    body.setAttribute("data-theme", stored);
  }
  themeBtn.setAttribute("aria-pressed", String(body.getAttribute("data-theme") === "paper"));
  themeBtn.addEventListener("click", function () {
    var next = body.getAttribute("data-theme") === "paper" ? "onyx" : "paper";
    body.setAttribute("data-theme", next);
    themeBtn.setAttribute("aria-pressed", String(next === "paper"));
    try { localStorage.setItem("cadence.theme", next); } catch (e) {}
  });

  /* ---------- Nav scroll state + progress bar ---------- */
  var nav = document.getElementById("nav");
  var progressBar = document.getElementById("progress-bar");
  var ticking = false;

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var y = window.scrollY || window.pageYOffset;
      nav.classList.toggle("is-scrolled", y > 24);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      progressBar.style.width = (max > 0 ? (y / max) * 100 : 0) + "%";
      ticking = false;
    });
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- Scroll reveals ---------- */
  var revealEls = Array.prototype.slice.call(document.querySelectorAll(".reveal"));
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  } else {
    var revealIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -8% 0px" });
    revealEls.forEach(function (el) { revealIO.observe(el); });
  }

  /* ---------- Count-up metrics ---------- */
  function formatNumber(value, decimals) {
    return value.toLocaleString("en-US", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function countUp(el) {
    var target = parseFloat(el.getAttribute("data-count"));
    var decimals = parseInt(el.getAttribute("data-decimals") || "0", 10);
    if (prefersReduced) {
      el.textContent = formatNumber(target, decimals);
      return;
    }
    var duration = 1600;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 4);
      el.textContent = formatNumber(target * eased, decimals);
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  var counters = Array.prototype.slice.call(document.querySelectorAll("[data-count]"));
  if (!("IntersectionObserver" in window)) {
    counters.forEach(countUp);
  } else {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          countUp(entry.target);
          countIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (el) { countIO.observe(el); });
  }

  /* ---------- Strikethrough trigger ---------- */
  var strikeEl = document.querySelector("[data-strike]");
  if (strikeEl && "IntersectionObserver" in window && !prefersReduced) {
    var strikeIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          strikeEl.classList.add("is-struck");
          strikeIO.disconnect();
        }
      });
    }, { threshold: 0.8 });
    strikeIO.observe(strikeEl);
  } else if (strikeEl) {
    strikeEl.classList.add("is-struck");
  }

  /* ---------- Fleet feed rotation ---------- */
  var feedLine = document.getElementById("feed-line");
  var feedItems = [
    "sentinel · deduped 14 contacts in Acme Corp",
    "prospector · booked demo with Kestrel Health",
    "scribe · logged 6 calls → salesforce, 0 errors",
    "nurturer · revived $120K stalled deal at Vantage",
    "sentinel · flagged churn risk on Okto renewal",
    "prospector · enriched 212 leads from intent signals",
    "scribe · updated close dates on 31 opportunities",
    "nurturer · reply rate up 18% this week"
  ];
  var feedIndex = 0;
  if (feedLine && !prefersReduced) {
    setInterval(function () {
      feedIndex = (feedIndex + 1) % feedItems.length;
      feedLine.style.transition = "opacity .3s ease, transform .3s ease";
      feedLine.style.opacity = "0";
      feedLine.style.transform = "translateY(6px)";
      setTimeout(function () {
        feedLine.textContent = feedItems[feedIndex];
        feedLine.style.opacity = "1";
        feedLine.style.transform = "translateY(0)";
      }, 320);
    }, 3600);
  }

  /* ---------- CTA form ---------- */
  var form = document.getElementById("cta-form");
  var emailInput = document.getElementById("cta-email");
  var msg = document.getElementById("cta-msg");
  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var value = emailInput.value.trim();
    msg.classList.remove("is-error");
    emailInput.classList.remove("is-error");
    if (!EMAIL_RE.test(value)) {
      msg.textContent = "// that email doesn't look right — try again";
      msg.classList.add("is-error");
      emailInput.classList.add("is-error");
      emailInput.focus();
      return;
    }
    msg.textContent = "// you're in — your first agent deploys within the hour";
    form.reset();
  });

  /* ---------- Smooth anchor focus for a11y ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function () {
      var id = link.getAttribute("href");
      if (id.length < 2) return;
      var target = document.querySelector(id);
      if (target) {
        target.setAttribute("tabindex", "-1");
        setTimeout(function () { target.focus({ preventScroll: true }); }, 450);
      }
    });
  });
})();
