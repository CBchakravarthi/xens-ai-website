(function () {
  "use strict";

  var CONTACT_EMAIL = "hello@xens.ai";

  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("site-nav");
  var label = toggle.querySelector(".menu-label");

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    label.textContent = open ? "Close" : "Menu";
    document.body.classList.toggle("menu-open", open);
  }

  toggle.addEventListener("click", function () {
    var open = toggle.getAttribute("aria-expanded") !== "true";
    setMenu(open);
    if (open) {
      var first = nav.querySelector("a");
      if (first) first.focus();
    }
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) setMenu(false);
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      toggle.focus();
    }
  });

  var desktop = window.matchMedia("(min-width: 960px)");
  function closeIfDesktop(event) {
    if (event.matches) setMenu(false);
  }
  if (desktop.addEventListener) desktop.addEventListener("change", closeIfDesktop);
  else if (desktop.addListener) desktop.addListener(closeIfDesktop);

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var revealEls = document.querySelectorAll(".reveal");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-in");
          revealObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -4% 0px", threshold: 0.01 }
    );
    revealEls.forEach(function (el) {
      var rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96 && rect.bottom > 0) {
        el.classList.add("is-in");
      } else {
        revealObserver.observe(el);
      }
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-in");
    });
  }

  var header = document.querySelector(".site-header");
  function syncHeader() {
    if (!header) return;
    header.classList.toggle("is-solid", window.scrollY > 24);
  }
  syncHeader();
  window.addEventListener("scroll", syncHeader, { passive: true });

  var sectionIds = ["features", "game", "dojo", "about", "contact"];
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"));
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            if (link.getAttribute("href") === "#" + entry.target.id) {
              link.setAttribute("aria-current", "true");
            } else {
              link.removeAttribute("aria-current");
            }
          });
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  var form = document.getElementById("contact-form");
  var status = document.getElementById("form-status");
  var emailLink = document.getElementById("contact-email");
  if (emailLink) {
    emailLink.setAttribute("href", "mailto:" + CONTACT_EMAIL);
    emailLink.textContent = CONTACT_EMAIL;
  }
  if (form) form.setAttribute("action", "mailto:" + CONTACT_EMAIL);

  function fieldInvalid(name, invalid) {
    var field = form.elements[name];
    if (!field) return;
    if (invalid) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var data = new FormData(form);
    var name = String(data.get("name") || "").trim();
    var email = String(data.get("email") || "").trim();
    var interest = String(data.get("interest") || "").trim();
    var message = String(data.get("message") || "").trim();
    var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    fieldInvalid("name", !name);
    fieldInvalid("email", !emailOk);
    fieldInvalid("interest", !interest);
    fieldInvalid("message", !message);

    if (!name || !emailOk || !interest || !message) {
      status.classList.add("is-error");
      status.textContent = "Please add your name, a valid email, how we can help, and a short message.";
      var firstInvalid = form.querySelector("[aria-invalid='true']");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    var address = CONTACT_EMAIL;
    var subject = "Hello from the Xens.ai website";
    var body = ["Name: " + name, "Email: " + email, "Interest: " + interest, "", message].join("\n");
    status.classList.remove("is-error");
    status.textContent = "This opens your email app with your message ready to send. If it does not, write to " + address + ".";
    window.location.href = "mailto:" + address + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
  });
})();
