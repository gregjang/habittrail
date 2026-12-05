/* HabitTrail: progressive enhancement.
   Without JavaScript the nav is always visible, FAQ answers are always
   shown, and the theme follows the system setting. */
(function () {
  var root = document.documentElement;
  root.classList.add("js");

  /* ---------- Interface text (English / Korean, chosen by <html lang>) ---------- */
  var STRINGS = {
    en: {
      darkTheme: "Dark theme",
      menu: "Menu",
      nameRequired: "Please enter your name.",
      emailRequired: "Please enter your email address.",
      emailSpaces: "Your email address can't contain spaces.",
      emailNoAt: "Your email address is missing the @ symbol. It should look like name@example.com.",
      emailManyAt: "Your email address can only contain one @ symbol.",
      emailBeforeAt: "Please enter the part of your email address before the @ symbol.",
      emailAfterAt: "Please enter the part of your email address after the @ symbol, such as example.com.",
      emailDomain: "The domain in your email address looks incomplete. It should look like name@example.com.",
      messageRequired: "Please enter a message so we know how to help.",
      sendFailed: "Sorry, your message couldn't be sent. Your details are still here, so please try again in a moment."
    },
    ko: {
      darkTheme: "다크 테마",
      menu: "메뉴",
      nameRequired: "이름을 입력해 주세요.",
      emailRequired: "이메일 주소를 입력해 주세요.",
      emailSpaces: "이메일 주소에는 공백을 넣을 수 없습니다.",
      emailNoAt: "이메일 주소에 @ 기호가 없습니다. name@example.com 형식으로 입력해 주세요.",
      emailManyAt: "이메일 주소에는 @ 기호를 하나만 사용할 수 있습니다.",
      emailBeforeAt: "이메일 주소에서 @ 앞부분을 입력해 주세요.",
      emailAfterAt: "이메일 주소에서 @ 뒷부분(예: example.com)을 입력해 주세요.",
      emailDomain: "이메일 주소의 도메인이 올바르지 않은 것 같습니다. name@example.com 형식으로 입력해 주세요.",
      messageRequired: "어떤 도움이 필요한지 알 수 있도록 메시지를 입력해 주세요.",
      sendFailed: "죄송합니다. 메시지를 보내지 못했습니다. 입력한 내용은 그대로 남아 있으니 잠시 후 다시 시도해 주세요."
    }
  };
  var T = STRINGS[(root.lang || "en").slice(0, 2).toLowerCase()] || STRINGS.en;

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
      // Constant name; the pressed state carries on/off, so it is announced once.
      themeBtn.textContent = T.darkTheme;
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
    menuBtn.textContent = T.menu;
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

  /* ---------- Contact form validation (custom messages, no reliance on browser bubbles) ---------- */
  var form = document.querySelector(".contact-form");
  if (form) {
    var EMAIL_RE = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

    var checks = {
      name: function (v) {
        if (!v) return T.nameRequired;
        return "";
      },
      email: function (v) {
        if (!v) return T.emailRequired;
        if (/\s/.test(v)) return T.emailSpaces;
        if (v.indexOf("@") === -1) return T.emailNoAt;
        if (v.indexOf("@") !== v.lastIndexOf("@")) return T.emailManyAt;
        if (v.charAt(0) === "@") return T.emailBeforeAt;
        if (v.charAt(v.length - 1) === "@") return T.emailAfterAt;
        if (!EMAIL_RE.test(v)) return T.emailDomain;
        return "";
      },
      message: function (v) {
        if (!v) return T.messageRequired;
        return "";
      }
    };

    function fieldFor(name) { return form.elements[name]; }

    function validateField(name) {
      var input = fieldFor(name);
      var error = document.getElementById(input.getAttribute("aria-describedby"));
      var msg = checks[name](input.value.trim());
      error.textContent = msg;
      error.hidden = !msg;
      if (msg) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
      return !msg;
    }

    Object.keys(checks).forEach(function (name) {
      var input = fieldFor(name);
      // Validate when leaving a field; once it shows an error, re-check as the user types.
      input.addEventListener("blur", function () {
        if (input.value !== "" || input.hasAttribute("aria-invalid")) validateField(name);
      });
      input.addEventListener("input", function () {
        if (input.hasAttribute("aria-invalid")) validateField(name);
      });
    });

    var formError = document.getElementById("contact-form-error");
    var success = document.getElementById("contact-success");
    var submitBtn = form.querySelector('[type="submit"]');

    function showFormError(msg) {
      formError.textContent = msg;
      formError.hidden = !msg;
    }

    form.addEventListener("submit", function (e) {
      showFormError("");
      var firstInvalid = null;
      Object.keys(checks).forEach(function (name) {
        if (!validateField(name) && !firstInvalid) firstInvalid = fieldFor(name);
      });
      e.preventDefault(); // we handle submission ourselves so typed values are never lost
      if (firstInvalid) {
        firstInvalid.focus(); // entered values stay in place; only the fields to fix show messages
        return;
      }

      // Netlify Forms: POST the fields URL-encoded (JSON isn't supported) to the site root.
      // The hidden "form-name" input tells Netlify which form this is.
      var request = fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: new URLSearchParams(new FormData(form)).toString()
      }).then(function (r) { if (!r.ok) throw new Error("bad status"); });

      submitBtn.disabled = true;
      request.then(function () {
        document.getElementById("contact-success-name").textContent = fieldFor("name").value.trim();
        document.getElementById("contact-success-email").textContent = fieldFor("email").value.trim();
        form.hidden = true;
        success.hidden = false;
        success.focus();
      }).catch(function () {
        showFormError(T.sendFailed);
      }).then(function () {
        submitBtn.disabled = false;
      });
    });

    document.getElementById("contact-another").addEventListener("click", function () {
      form.reset();
      success.hidden = true;
      form.hidden = false;
      fieldFor("name").focus();
    });
  }
})();
