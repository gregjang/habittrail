/* HabitTrail: progressive enhancement.
   Without JavaScript the nav is always visible, FAQ answers are always
   shown, and the theme follows the system setting. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- Theme (remembered between visits) ---------- */
  var THEME_KEY = "habittrail-theme";

  function storedTheme() {
    try {
      var value = localStorage.getItem(THEME_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch (e) {
      return null; // storage blocked (private mode, etc.)
    }
  }

  function currentTheme() {
    return (
      root.getAttribute("data-theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")
    );
  }

  // Normally already applied by the inline script in <head>; repeated here as a fallback.
  var saved = storedTheme();
  if (saved) root.setAttribute("data-theme", saved);

  /* ---------- Header controls ---------- */
  var header = document.querySelector("header");
  var nav = header && header.querySelector("nav");

  if (header && nav) {
    var actions = document.createElement("div");
    actions.className = "header-actions";

    var themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "icon-button theme-toggle";

    function renderThemeBtn() {
      var dark = currentTheme() === "dark";
      themeBtn.setAttribute("aria-pressed", String(dark));
      themeBtn.textContent = dark ? "Dark theme" : "Light theme";
      themeBtn.setAttribute(
        "aria-label",
        dark ? "Dark theme on. Switch to light theme" : "Light theme on. Switch to dark theme"
      );
    }
    themeBtn.addEventListener("click", function () {
      var next = currentTheme() === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
      renderThemeBtn();
    });
    renderThemeBtn();

    var menuBtn = document.createElement("button");
    menuBtn.type = "button";
    menuBtn.className = "icon-button menu-toggle";
    menuBtn.textContent = "Menu";
    menuBtn.setAttribute("aria-expanded", "false");
    nav.id = nav.id || "site-nav";
    menuBtn.setAttribute("aria-controls", nav.id);

    function setMenu(open) {
      menuBtn.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    }
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuBtn.focus();
      }
    });

    actions.appendChild(themeBtn);
    actions.appendChild(menuBtn);
    header.insertBefore(actions, nav);
  }

  /* ---------- FAQ accordion (all collapsed by default) ---------- */
  document.querySelectorAll(".faq li").forEach(function (item, i) {
    var question = item.querySelector("h3");
    if (!question) return;

    var panel = document.createElement("div");
    panel.className = "faq-answer";
    panel.id = "faq-answer-" + (i + 1);
    panel.hidden = true;
    while (question.nextSibling) panel.appendChild(question.nextSibling);
    item.appendChild(panel);

    var button = document.createElement("button");
    button.type = "button";
    button.className = "faq-question";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", panel.id);
    button.textContent = question.textContent;
    question.textContent = "";
    question.appendChild(button);

    button.addEventListener("click", function () {
      var open = button.getAttribute("aria-expanded") !== "true";
      button.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
    });
  });
})();
