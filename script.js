
/* =========================================
   REBOUND BALL - WEBSITE INTERACTIONS
   ========================================= */

document.addEventListener("DOMContentLoaded", () => {

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  /* =====================================
     LOADING SCREEN
     ===================================== */

  const loading = document.createElement("div");
  loading.id = "rb-loading";

  const ball = document.createElement("div");
  ball.className = "loading-ball";

  const loadingLogo = document.createElement("div");
  loadingLogo.className = "transition-logo";
  loadingLogo.innerHTML = "REBOUND <span>BALL</span>";

  loading.append(ball, loadingLogo);
  document.body.appendChild(loading);

  const hideLoading = () => {
    loading.classList.add("hidden");
  };

  if (document.readyState === "complete") {
    setTimeout(hideLoading, reducedMotion ? 0 : 1000);
  } else {
    window.addEventListener("load", () => {
      setTimeout(hideLoading, reducedMotion ? 0 : 1000);
    }, { once: true });
  }

  /* =====================================
     PAGE TRANSITIONS
     ===================================== */

  const transition = document.createElement("div");
  transition.id = "page-transition";

  const transitionLogo = document.createElement("div");
  transitionLogo.className = "transition-logo";
  transitionLogo.innerHTML = "REBOUND <span>BALL</span>";

  transition.appendChild(transitionLogo);
  document.body.appendChild(transition);

  document.addEventListener("click", (event) => {

    const link = event.target.closest("a");

    if (!link) return;

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      link.target ||
      link.hasAttribute("download")
    ) {
      return;
    }

    const href = link.getAttribute("href");

    if (!href || href.startsWith("#")) return;

    const destination = new URL(
      link.href,
      window.location.href
    );

    if (
      destination.origin !== window.location.origin ||
      (
        destination.pathname === window.location.pathname &&
        destination.search === window.location.search
      )
    ) {
      return;
    }

    event.preventDefault();

    transition.classList.add("active");

    setTimeout(() => {
      window.location.href = destination.href;
    }, reducedMotion ? 0 : 450);

  });

  /* =====================================
     BACK TO TOP
     ===================================== */

  const backToTop = document.createElement("button");

  backToTop.id = "back-to-top";
  backToTop.type = "button";
  backToTop.textContent = "↑";
  backToTop.setAttribute(
    "aria-label",
    "Back to top"
  );

  document.body.appendChild(backToTop);

  const updateBackToTop = () => {

    backToTop.classList.toggle(
      "visible",
      window.scrollY > 350
    );

  };

  window.addEventListener(
    "scroll",
    updateBackToTop,
    { passive: true }
  );

  updateBackToTop();

  backToTop.addEventListener("click", () => {

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth"
    });

  });

  /* =====================================
     ARENA INTERACTIONS
     ===================================== */

  document.addEventListener("click", (event) => {

    const object = event.target.closest("[data-arena]");

    if (!object) return;

    const objects = document.querySelectorAll("[data-arena]");

    objects.forEach((item) => {

      item.classList.remove("selected");

      item.setAttribute(
        "aria-pressed",
        "false"
      );

    });

    object.classList.add("selected");

    object.setAttribute(
      "aria-pressed",
      "true"
    );

    const info = document.querySelector("#arena-info");

    if (info) {

      const explanation = object.dataset.description;

      if (explanation) {
        info.textContent = explanation;
      }

    }

  });

  /* =====================================
     STARTER TOUR
     ===================================== */

  document.addEventListener("click", (event) => {

    const next = event.target.closest("[data-tour-next]");
    const previous = event.target.closest("[data-tour-back]");

    if (next) {

      const current = document.querySelector(
        ".tour-stage.active"
      );

      const following = current?.nextElementSibling;

      if (following?.classList.contains("tour-stage")) {

        current.classList.remove("active");
        following.classList.add("active");

      }

    }

    if (previous) {

      const current = document.querySelector(
        ".tour-stage.active"
      );

      const before = current?.previousElementSibling;

      if (before?.classList.contains("tour-stage")) {

        current.classList.remove("active");
        before.classList.add("active");

      }

    }

  });

  /* =====================================
     RULE FINDER
     ===================================== */

  const ruleSearch = document.querySelector("#rule-search");

  if (ruleSearch) {

    ruleSearch.addEventListener("input", () => {

      const query = ruleSearch.value
        .trim()
        .toLowerCase();

      document.querySelectorAll("[data-rule]").forEach((rule) => {

        const content = rule.textContent.toLowerCase();

        const keywords = (
          rule.dataset.keywords || ""
        ).toLowerCase();

        rule.hidden = !(
          content.includes(query) ||
          keywords.includes(query)
        );

      });

    });

  }

  /* =====================================
     RULE CHALLENGE
     ===================================== */

  document.addEventListener("click", (event) => {

    const answer = event.target.closest("[data-answer]");

    if (!answer) return;

    const question = answer.closest("[data-question]");

    if (!question) return;

    if (question.dataset.answered === "true") return;

    question.dataset.answered = "true";

    question.querySelectorAll("[data-answer]").forEach((option) => {

      option.disabled = true;

    });

    const feedback = question.querySelector("[data-feedback]");

    const correct = answer.dataset.answer === "correct";

    answer.classList.add(
      correct ? "correct-answer" : "wrong-answer"
    );

    if (feedback) {

      feedback.textContent = correct
        ? "Correct! Well done!"
        : "Not quite! Check the explanation and learn the rule.";

    }

  });

  /* =====================================
     SMOOTH SCROLLING
     ===================================== */

  document.querySelectorAll('a[href^="#"]').forEach((link) => {

    link.addEventListener("click", (event) => {

      const targetId = link.getAttribute("href");

      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);

      if (!target) return;

      event.preventDefault();

      target.scrollIntoView({
        behavior: reducedMotion ? "auto" : "smooth",
        block: "start"
      });

    });

  });

});

/* =====================================
   BROWSER BACK/FORWARD SUPPORT
   ===================================== */

window.addEventListener("pageshow", () => {

  const transition = document.querySelector(
    "#page-transition"
  );

  if (transition) {
    transition.classList.remove("active");
  }

});
