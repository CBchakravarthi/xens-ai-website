(function () {
  "use strict";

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

  var sectionIds = ["overview", "hall", "figures", "roster"];
  var navLinks = Array.prototype.slice.call(nav.querySelectorAll("a[href^='#']"));
  function setCurrentNav(id) {
    navLinks.forEach(function (link) {
      if (id && link.getAttribute("href") === "#" + id) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }
  if ("IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          setCurrentNav(entry.target.id === "overview" ? "" : entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );
    sectionIds.forEach(function (id) {
      var section = document.getElementById(id);
      if (section) spy.observe(section);
    });
  }

  var cards = Array.prototype.slice.call(document.querySelectorAll(".figure-card"));
  var picks = Array.prototype.slice.call(document.querySelectorAll(".figure-pick"));
  var currentId = cards[0] ? cards[0].getAttribute("data-id") : "";

  function cardById(id) {
    return cards.filter(function (card) {
      return card.getAttribute("data-id") === id;
    })[0];
  }

  function visibleCards() {
    return cards.filter(function (card) {
      return !card.hidden;
    });
  }

  function scrollPickInRow(pick) {
    var row = pick.parentElement;
    if (!row) return;
    var left = pick.offsetLeft - (row.clientWidth - pick.clientWidth) / 2;
    row.scrollTo({
      left: Math.max(0, left),
      behavior: reduceMotion ? "auto" : "smooth"
    });
  }

  function setStage(id, focusPick, scrollPick) {
    var card = cardById(id);
    if (!card) return;
    currentId = id;
    var pose = card.querySelector(".pose-stage svg");
    var stagePose = document.getElementById("stage-pose");
    stagePose.innerHTML = pose ? pose.outerHTML.replace(/card-/g, "stage-live-") : "";
    var liveSvg = stagePose.querySelector("svg");
    if (liveSvg) {
      liveSvg.setAttribute("role", "img");
      liveSvg.removeAttribute("aria-hidden");
    }

    document.getElementById("stage-kicker").textContent =
      card.querySelector(".idx").textContent + " · " + card.getAttribute("data-category");
    document.getElementById("stage-name").textContent = card.querySelector("h3").textContent;
    document.getElementById("stage-title").textContent = card.querySelector(".figure-title").textContent;
    document.getElementById("stage-belt").innerHTML = card.querySelector(".belt-line").innerHTML;
    document.getElementById("stage-pose-title").textContent = card.querySelector(".pose-title strong").textContent;
    document.getElementById("stage-pose-desc").textContent = card.querySelector(".story")
      ? card.getAttribute("data-posedesc") || ""
      : "";
    document.getElementById("stage-ratings").innerHTML = card.querySelector(".ratings").outerHTML;

    picks.forEach(function (pick) {
      var on = pick.getAttribute("data-figure") === id;
      pick.setAttribute("aria-pressed", on ? "true" : "false");
      if (on) {
        if (scrollPick) scrollPickInRow(pick);
        if (focusPick) pick.focus();
      }
    });
  }

  function applyStageDetails(id) {
    var card = cardById(id);
    if (!card) return;
    document.getElementById("stage-pose-desc").textContent = card.getAttribute("data-posedesc") || "";
    var focusEl = document.getElementById("stage-focus");
    focusEl.textContent = "";
    var focusLabel = document.createElement("strong");
    focusLabel.textContent = "Training focus. ";
    focusEl.appendChild(focusLabel);
    focusEl.appendChild(document.createTextNode(card.getAttribute("data-focus") || ""));
    document.getElementById("stage-wing").textContent = card.getAttribute("data-wing") || "";
    var photo = document.getElementById("stage-photo");
    photo.src = card.getAttribute("data-photo");
    photo.alt = card.getAttribute("data-photo-alt");
    document.getElementById("stage-photo-caption").textContent = card.getAttribute("data-photo-caption");
  }

  function selectFigure(id, focusPick, scrollPick) {
    setStage(id, focusPick, scrollPick);
    applyStageDetails(id);
  }

  picks.forEach(function (pick) {
    pick.addEventListener("click", function () {
      selectFigure(pick.getAttribute("data-figure"), false, true);
    });
  });

  function stepFigure(dir) {
    var ids = picks.map(function (pick) {
      return pick.getAttribute("data-figure");
    });
    var index = ids.indexOf(currentId);
    var next = ids[(index + dir + ids.length) % ids.length];
    selectFigure(next, true, true);
  }

  document.getElementById("stage-prev").addEventListener("click", function () {
    stepFigure(-1);
  });
  document.getElementById("stage-next").addEventListener("click", function () {
    stepFigure(1);
  });

  document.getElementById("figure-stage").addEventListener("keydown", function (event) {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepFigure(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepFigure(1);
    }
  });

  var filters = { cat: "All", belt: "All", q: "" };
  var countEl = document.getElementById("roster-count");
  var emptyEl = document.getElementById("roster-empty");
  var resetBtn = document.getElementById("reset-filters");
  var search = document.getElementById("roster-search");
  var beltSel = document.getElementById("belt-filter");

  function renderRoster() {
    var shown = 0;
    cards.forEach(function (card) {
      var hay = (card.getAttribute("data-search") || "").toLowerCase();
      var match =
        (filters.cat === "All" || card.getAttribute("data-category") === filters.cat) &&
        (filters.belt === "All" || card.getAttribute("data-belt") === filters.belt) &&
        (!filters.q || hay.indexOf(filters.q) !== -1);
      card.hidden = !match;
      if (match) shown += 1;
    });
    countEl.textContent = "Showing " + shown + " of " + cards.length + " characters";
    emptyEl.hidden = shown !== 0;
    resetBtn.hidden = filters.cat === "All" && filters.belt === "All" && !filters.q;
    document.querySelectorAll(".pill").forEach(function (pill) {
      pill.setAttribute("aria-pressed", pill.getAttribute("data-cat") === filters.cat ? "true" : "false");
    });
  }

  document.querySelectorAll(".pill").forEach(function (pill) {
    pill.addEventListener("click", function () {
      filters.cat = pill.getAttribute("data-cat");
      renderRoster();
    });
  });
  beltSel.addEventListener("change", function () {
    filters.belt = beltSel.value;
    renderRoster();
  });
  search.addEventListener("input", function () {
    filters.q = search.value.trim().toLowerCase();
    renderRoster();
  });
  document.getElementById("roster-filters").addEventListener("submit", function (event) {
    event.preventDefault();
  });
  resetBtn.addEventListener("click", function () {
    filters = { cat: "All", belt: "All", q: "" };
    search.value = "";
    beltSel.value = "All";
    renderRoster();
  });

  var modal = document.getElementById("char-modal");
  var dialog = modal.querySelector(".dialog");
  var lastFocus = null;
  var modalIndex = 0;
  var modalList = cards.slice();

  function fillModal(card) {
    document.getElementById("m-art").innerHTML =
      '<div class="pose-stage">' + card.querySelector(".pose-stage svg").outerHTML.replace(/card-/g, "modal-") + "</div>" +
      card.querySelector(".ratings").outerHTML;
    document.getElementById("m-cat").textContent =
      card.querySelector(".idx").textContent + " · " + card.getAttribute("data-category");
    document.getElementById("m-name").textContent = card.querySelector("h3").textContent;
    document.getElementById("m-title").textContent = card.querySelector(".figure-title").textContent;
    document.getElementById("m-belt").innerHTML = card.querySelector(".belt-line").innerHTML;
    document.getElementById("m-beltnote").textContent = card.getAttribute("data-belt-note") || "";
    document.getElementById("m-posename").textContent = card.querySelector(".pose-title strong").textContent;
    document.getElementById("m-posedesc").textContent = card.getAttribute("data-posedesc") || "";
    document.getElementById("m-story").textContent = card.querySelector(".story").textContent;
    document.getElementById("m-role").textContent = card.getAttribute("data-role") || "";
    document.getElementById("m-focus").textContent = card.getAttribute("data-focus") || "";
    document.getElementById("m-pos").textContent = modalIndex + 1 + " of " + modalList.length;
  }

  function openModal(id, trigger) {
    var pool = visibleCards();
    modalList = pool.some(function (card) {
      return card.getAttribute("data-id") === id;
    })
      ? pool
      : cards.slice();
    modalIndex = Math.max(
      0,
      modalList.findIndex(function (card) {
        return card.getAttribute("data-id") === id;
      })
    );
    lastFocus = trigger || document.activeElement;
    fillModal(modalList[modalIndex]);
    modal.hidden = false;
    document.body.classList.add("modal-open");
    modal.querySelector(".dialog-close").focus();
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove("modal-open");
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
  }

  function stepModal(dir) {
    modalIndex = (modalIndex + dir + modalList.length) % modalList.length;
    fillModal(modalList[modalIndex]);
    dialog.scrollTop = 0;
  }

  document.getElementById("roster-grid").addEventListener("click", function (event) {
    var button = event.target.closest("[data-open]");
    if (button) openModal(button.getAttribute("data-open"), button);
  });
  document.getElementById("stage-profile").addEventListener("click", function () {
    openModal(currentId, document.getElementById("stage-profile"));
  });
  modal.addEventListener("click", function (event) {
    if (event.target.closest("[data-close]")) closeModal();
    else if (event.target.closest("[data-prev]")) stepModal(-1);
    else if (event.target.closest("[data-next]")) stepModal(1);
  });

  var photoModal = document.getElementById("photo-modal");
  var photoLastFocus = null;

  function openPhoto(button) {
    photoLastFocus = button;
    var img = document.getElementById("photo-full");
    img.src = button.getAttribute("data-photo");
    img.alt = button.getAttribute("data-alt");
    document.getElementById("photo-caption").textContent = button.getAttribute("data-caption");
    photoModal.hidden = false;
    document.body.classList.add("modal-open");
    photoModal.querySelector(".dialog-close").focus();
  }

  function closePhoto() {
    if (photoModal.hidden) return;
    photoModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (photoLastFocus && document.contains(photoLastFocus)) photoLastFocus.focus();
  }

  document.querySelectorAll(".hall-open").forEach(function (button) {
    button.addEventListener("click", function () {
      openPhoto(button);
    });
  });
  photoModal.addEventListener("click", function (event) {
    if (event.target.closest("[data-photo-close]")) closePhoto();
  });

  function trapFocus(container, event) {
    var focusable = Array.prototype.slice
      .call(container.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"))
      .filter(function (el) {
        return !el.disabled && el.offsetParent !== null;
      });
    if (!focusable.length) return;
    var first = focusable[0];
    var last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }

  document.addEventListener("keydown", function (event) {
    if (!photoModal.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        closePhoto();
      } else if (event.key === "Tab") {
        trapFocus(photoModal.querySelector(".dialog"), event);
      }
      return;
    }
    if (modal.hidden) return;
    if (event.key === "Escape") {
      event.preventDefault();
      closeModal();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      stepModal(-1);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      stepModal(1);
    } else if (event.key === "Tab") {
      trapFocus(dialog, event);
    }
  });

  selectFigure(currentId, false, false);
  renderRoster();
})();
