/* Weihnachtsrätsel – Adventskalender-Logik */
(() => {
  "use strict";

  const DOORS = (window.ADVENT && Array.isArray(window.ADVENT.doors)) ? window.ADVENT.doors : [];
  const BY_DAY = new Map(DOORS.map((door) => [door.day, door]));
  const MAX_ATTEMPTS = 5;

  const $ = (selector, root = document) => root.querySelector(selector);

  const els = {
    calendar: $("#calendar"),
    heroStatus: $("#heroStatus"),
    progressLabel: $("#progressLabel"),
    progressBar: $("#progressBar"),
    progressFill: $("#progressFill"),
    sheet: $("#sheet"),
    panel: $("#sheetPanel"),
    sheetBadge: $("#sheetBadge"),
    sheetTitle: $("#sheetTitle"),
    sheetIcon: $("#sheetIcon"),
    riddle: $("#riddleText"),
    viewPlay: $("#viewPlay"),
    viewWin: $("#viewWin"),
    form: $("#answerForm"),
    input: $("#answerInput"),
    checkBtn: $("#checkBtn"),
    attemptsLabel: $("#attemptsLabel"),
    attemptsDots: $("#attemptsDots"),
    feedback: $("#feedback"),
    hintBox: $("#hintBox"),
    hintText: $("#hintText"),
    hintBtn: $("#hintBtn"),
    winAnswer: $("#winAnswer"),
    winText: $("#winText"),
    winRiddle: $("#winRiddle"),
    confetti: $("#confetti"),
    toast: $("#toast"),
    reset: $("#resetBtn")
  };

  /* ---------- Datum & Modi ---------- */

  const now = new Date();
  const params = new URLSearchParams(window.location.search);
  const preview = params.has("preview") || params.has("vorschau");
  const dayParam = Number.parseInt(params.get("day") || "", 10);
  const simulated = Number.isInteger(dayParam) && dayParam >= 1 && dayParam <= 24;
  const isDecember = now.getMonth() === 11;
  const seasonYear = now.getMonth() === 0 ? now.getFullYear() - 1 : now.getFullYear();
  const overrideMode = preview || simulated;

  let currentDay = 0;
  if (isDecember) currentDay = Math.min(now.getDate(), 24);
  else if (now.getMonth() === 0) currentDay = 24; // Januar: die Saison ist vorbei
  if (preview) currentDay = 24;
  if (simulated) currentDay = dayParam;

  const STORAGE_KEY = `advent-${seasonYear}-v3${overrideMode ? "-demo" : ""}`;
  const LEGACY_KEY = `advent-${seasonYear}-v2${overrideMode ? "-demo" : ""}`;
  const LEGACY_DAYS = 16; // Türchen 1–16 sind unverändert und behalten ihren Fortschritt

  let state = {};
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored) {
      state = JSON.parse(stored);
    } else {
      const legacy = window.localStorage.getItem(LEGACY_KEY);
      if (legacy) {
        const old = JSON.parse(legacy) || {};
        for (let day = 1; day <= LEGACY_DAYS; day += 1) {
          if (old[day]) state[day] = old[day];
        }
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      }
    }
  } catch (error) {
    state = {};
  }
  if (!state || typeof state !== "object") state = {};

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (error) {
      /* Speichern ist optional – die Seite funktioniert auch ohne. */
    }
  }

  function getState(day) {
    return state[day] || {};
  }

  function updateState(day, patch) {
    state[day] = Object.assign({}, state[day], patch);
    saveState();
  }

  function statusText() {
    if (simulated) return `Testmodus: offen bis zum ${dayParam}. Dezember.`;
    if (preview) return "Vorschau: alle 24 Türchen sind offen.";
    if (!isDecember) {
      return now.getMonth() === 0
        ? "Der Kalender ist vorbei – alle Türchen bleiben offen."
        : "Der Kalender öffnet sich am 1. Dezember.";
    }
    const day = now.getDate();
    if (day > 24) return "Alle 24 Türchen sind offen. Frohe Weihnachten!";
    if (day === 1) return "Heute ist der 1. Dezember – das erste Türchen ist offen.";
    return `Heute ist der ${day}. Dezember – ${day} von 24 Türchen sind offen.`;
  }

  /* ---------- Antworten prüfen ---------- */

  function normalize(value) {
    return String(value)
      .toLowerCase()
      .trim()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9]/g, "");
  }

  function stripArticle(value) {
    return value.replace(/^(einen|einem|einer|eine|ein|des|dem|den|der|die|das)/, "");
  }

  function decodeReveal(encoded) {
    const binary = window.atob(encoded);
    const bytes = Uint8Array.from(binary, (char) => char.charCodeAt(0));
    return Array.from(new TextDecoder().decode(bytes)).reverse().join("");
  }

  async function sha256Hex(text) {
    const digest = await window.crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
    return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
  }

  async function isCorrect(door, input) {
    const normalized = normalize(input);
    if (!normalized) return false;

    const guesses = new Set([normalized]);
    const withoutArticle = stripArticle(normalized);
    if (withoutArticle.length >= 2) guesses.add(withoutArticle);

    if (guesses.has(normalize(decodeReveal(door.reveal)))) return true;

    if (window.crypto && window.crypto.subtle && Array.isArray(door.check)) {
      const accepted = new Set(door.check);
      for (const guess of guesses) {
        if (accepted.has(await sha256Hex(guess))) return true;
      }
    }

    return false;
  }

  /* ---------- Kalender zeichnen ---------- */

  function dayLabel(day) {
    return `${day}. Dez`;
  }

  function renderCalendar() {
    const fragment = document.createDocumentFragment();

    DOORS.slice()
      .sort((a, b) => a.day - b.day)
      .forEach((door) => {
        const stored = getState(door.day);
        const solved = Boolean(stored.solved);
        const locked = door.day > currentDay;
        const isToday = isDecember && !overrideMode && door.day === now.getDate();

        const button = document.createElement("button");
        button.type = "button";
        button.className = "door";
        if (locked) button.classList.add("is-locked");
        if (solved) button.classList.add("is-solved");
        if (isToday) button.classList.add("is-today");
        button.dataset.day = String(door.day);
        button.dataset.pattern = door.pattern;
        button.style.setProperty("--c1", door.c1);
        button.style.setProperty("--c2", door.c2);
        button.style.setProperty("--accent", door.accent);
        button.style.setProperty("--tilt", String(door.tilt || 0));
        button.setAttribute(
          "aria-label",
          `Türchen ${door.day}, ${dayLabel(door.day)}: ${locked ? "noch geschlossen" : solved ? "gelöst" : "Rätsel öffnen"}`
        );

        const meta = locked ? `ab ${door.day}.12.` : solved ? "gelöst" : isToday ? "heute" : dayLabel(door.day);

        button.innerHTML = `
          <span class="door__face">
            <span class="door__num">${String(door.day).padStart(2, "0")}</span>
            <span class="door__icon" aria-hidden="true">${locked ? "🔒" : door.icon}</span>
            <span class="door__seal" aria-hidden="true">✓</span>
            <span class="door__meta">${meta}</span>
          </span>
        `;

        fragment.appendChild(button);
      });

    els.calendar.replaceChildren(fragment);
  }

  function solvedCount() {
    return DOORS.filter((door) => getState(door.day).solved).length;
  }

  function renderProgress() {
    const solved = solvedCount();
    els.progressLabel.textContent = `${solved} von ${DOORS.length} gelöst`;
    els.progressFill.style.width = `${(solved / DOORS.length) * 100}%`;
    els.progressBar.setAttribute("aria-valuenow", String(solved));
    els.progressBar.setAttribute("aria-valuetext", `${solved} von ${DOORS.length} Türchen gelöst`);
  }

  /* ---------- Dialog ---------- */

  let activeDay = null;
  let lastDay = null;
  let lastFocused = null;
  let closeTimer = 0;
  let submitting = false;

  function setFeedback(message, modifier) {
    els.feedback.textContent = message || "";
    els.feedback.className = modifier ? `feedback ${modifier}` : "feedback";
  }

  function renderAttempts(attempts) {
    const used = Math.min(attempts, MAX_ATTEMPTS);
    const dots = [];
    for (let index = 0; index < MAX_ATTEMPTS; index += 1) {
      const dot = document.createElement("span");
      dot.className = index < used ? "dot is-used" : "dot";
      dots.push(dot);
    }
    els.attemptsDots.replaceChildren(...dots);

    const left = Math.max(0, MAX_ATTEMPTS - attempts);
    if (left === 0) els.attemptsLabel.textContent = "Tipp verfügbar";
    else if (left === 1) els.attemptsLabel.textContent = "Noch 1 Versuch";
    else els.attemptsLabel.textContent = `Noch ${left} Versuche`;
  }

  function renderSheet(day, celebrate = false) {
    const door = BY_DAY.get(day);
    if (!door) return;
    const stored = getState(day);

    els.sheetBadge.textContent = `Türchen ${String(day).padStart(2, "0")}`;
    els.sheetTitle.textContent = `Türchen ${day}`;
    els.panel.setAttribute("aria-label", `Türchen ${day}: ${door.question}`);
    els.sheetIcon.textContent = door.icon;
    els.riddle.textContent = door.question;
    els.confetti.replaceChildren();

    if (stored.solved) {
      els.viewPlay.hidden = true;
      els.viewWin.hidden = false;
      els.winAnswer.textContent = decodeReveal(door.reveal);
      els.winText.textContent = door.explanation;
      els.winRiddle.textContent = `„${door.question}“`;
      if (celebrate) burstConfetti();
      return;
    }

    els.viewPlay.hidden = false;
    els.viewWin.hidden = true;
    els.input.value = "";
    els.input.disabled = false;
    els.checkBtn.disabled = false;
    setFeedback("");

    const attempts = Number(stored.attempts) || 0;
    const hintShown = Boolean(stored.hint);
    els.hintText.textContent = door.hint;
    els.hintBox.hidden = !hintShown;
    els.hintBtn.hidden = !(attempts >= MAX_ATTEMPTS && !hintShown);
    renderAttempts(attempts);

    if (attempts >= MAX_ATTEMPTS && !hintShown) {
      setFeedback("Fünf Versuche sind vorbei. Ein Tipp kann dir weiterhelfen.", "is-warn");
    }
  }

  function openSheet(day) {
    const door = BY_DAY.get(day);
    if (!door) return;

    window.clearTimeout(closeTimer);
    lastFocused = document.activeElement;
    lastDay = day;
    activeDay = day;
    renderSheet(day);
    els.sheet.hidden = false;
    els.panel.scrollTop = 0;
    document.body.classList.add("is-locked");
    window.requestAnimationFrame(() => {
      els.sheet.classList.add("is-open");
      els.panel.focus({ preventScroll: true });
    });
  }

  function closeSheet() {
    if (els.sheet.hidden || !els.sheet.classList.contains("is-open")) return;
    els.sheet.classList.remove("is-open");
    document.body.classList.remove("is-locked");
    els.confetti.replaceChildren();
    activeDay = null;

    const target =
      lastFocused && lastFocused.isConnected
        ? lastFocused
        : els.calendar.querySelector(`.door[data-day="${lastDay}"]`);
    if (target && typeof target.focus === "function") target.focus({ preventScroll: true });
    lastFocused = null;

    window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      els.sheet.hidden = true;
      els.input.classList.remove("is-shaking");
    }, 340);
  }

  /* ---------- Konfetti ---------- */

  function prefersReducedMotion() {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function burstConfetti() {
    if (prefersReducedMotion()) return;
    const colors = ["#f3dba7", "#e9c884", "#fff8e8", "#b9e8c9", "#ffd9de", "#cfe2ff"];
    for (let index = 0; index < 22; index += 1) {
      const bit = document.createElement("span");
      bit.className = "confetti__bit";
      bit.style.left = `${Math.random() * 100}%`;
      bit.style.background = colors[index % colors.length];
      bit.style.setProperty("--dx", `${Math.round((Math.random() - 0.5) * 150)}px`);
      bit.style.setProperty("--dur", `${1000 + Math.round(Math.random() * 900)}ms`);
      bit.style.animationDelay = `${Math.round(Math.random() * 220)}ms`;
      els.confetti.appendChild(bit);
      window.setTimeout(() => bit.remove(), 2700);
    }
  }

  /* ---------- Toast ---------- */

  let toastTimer = 0;

  function toast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("is-on");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => els.toast.classList.remove("is-on"), 2800);
  }

  /* ---------- Schnee ---------- */

  function initSnow() {
    const canvas = document.getElementById("snow");
    if (!canvas) return;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reduced = prefersReducedMotion();
    let width = 0;
    let height = 0;
    let flakes = [];
    let frame = 0;
    let resizeTimer = 0;

    function reset() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      context.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(150, Math.max(36, Math.round((width * height) / 16000)));
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 0.6 + Math.random() * 2,
        speed: 0.18 + Math.random() * 0.5,
        drift: -0.25 + Math.random() * 0.5,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.5
      }));
    }

    function draw() {
      context.clearRect(0, 0, width, height);
      for (const flake of flakes) {
        context.beginPath();
        context.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(255, 255, 255, ${flake.alpha})`;
        context.fill();
      }
    }

    function tick() {
      for (const flake of flakes) {
        flake.y += flake.speed;
        flake.x += Math.sin(flake.phase + flake.y * 0.012) * 0.18 + flake.drift * 0.12;
        if (flake.y > height + 6) {
          flake.y = -6;
          flake.x = Math.random() * width;
        }
        if (flake.x < -6) flake.x = width + 6;
        if (flake.x > width + 6) flake.x = -6;
      }
      draw();
      frame = window.requestAnimationFrame(tick);
    }

    function stop() {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    }

    function start() {
      if (!frame) frame = window.requestAnimationFrame(tick);
    }

    reset();
    draw();
    if (!reduced) start();

    window.addEventListener("resize", () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        stop();
        reset();
        draw();
        if (!reduced) start();
      }, 160);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) {
        stop();
      } else if (!reduced) {
        draw();
        start();
      }
    });
  }

  /* ---------- Ereignisse ---------- */

  function bindEvents() {
    els.calendar.addEventListener("click", (event) => {
      const button = event.target.closest(".door");
      if (!button) return;
      const day = Number(button.dataset.day);
      const door = BY_DAY.get(day);
      if (!door) return;

      if (day > currentDay) {
        button.classList.remove("is-nudged");
        void button.offsetWidth;
        button.classList.add("is-nudged");
        window.setTimeout(() => button.classList.remove("is-nudged"), 480);
        toast(`Türchen ${day} öffnet sich erst am ${day}. Dezember.`);
        return;
      }

      button.classList.add("is-opening");
      window.setTimeout(() => button.classList.remove("is-opening"), 620);
      openSheet(day);
    });

    els.form.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (activeDay === null || submitting) return;

      const day = activeDay;
      const door = BY_DAY.get(day);
      const stored = getState(day);
      if (!door || stored.solved) return;

      const value = els.input.value.trim();
      if (!value) {
        els.input.focus({ preventScroll: true });
        setFeedback("Schreib zuerst eine Antwort in das Feld.", "is-bad");
        return;
      }

      submitting = true;
      els.checkBtn.disabled = true;

      try {
        const correct = await isCorrect(door, value);

        if (correct) {
          updateState(day, { solved: true, solvedAt: Date.now() });
          renderCalendar();
          renderProgress();
          toast(
            solvedCount() === DOORS.length
              ? "Alle 24 Türchen gelöst. Frohe Weihnachten!"
              : "Türchen gelöst. Schönes Weiterrätseln!"
          );
          if (!els.sheet.hidden && activeDay === day) {
            renderSheet(day, true);
            els.panel.scrollTop = 0;
            const winButton = els.viewWin.querySelector(".win__close");
            if (winButton) winButton.focus({ preventScroll: true });
          }
          return;
        }

        const attempts = (Number(getState(day).attempts) || 0) + 1;
        updateState(day, { attempts });
        if (els.sheet.hidden || activeDay !== day) return;

        renderAttempts(attempts);
        els.input.value = "";
        els.input.classList.remove("is-shaking");
        void els.input.offsetWidth;
        els.input.classList.add("is-shaking");
        els.input.focus({ preventScroll: true });

        if (attempts >= MAX_ATTEMPTS) {
          const hintShown = Boolean(getState(day).hint);
          els.hintBtn.hidden = hintShown;
          setFeedback(
            hintShown
              ? "Leider falsch. Schau dir den Tipp oben noch einmal an."
              : "Leider falsch. Ab jetzt kannst du dir einen Tipp anzeigen lassen.",
            "is-warn"
          );
        } else {
          const left = MAX_ATTEMPTS - attempts;
          setFeedback(
            left === 1
              ? "Leider falsch. Ein Versuch bleibt dir noch."
              : `Leider falsch. Dir bleiben noch ${left} Versuche.`,
            "is-bad"
          );
        }
      } catch (error) {
        console.error(error);
        if (!els.sheet.hidden && activeDay === day) {
          setFeedback("Da ist etwas schiefgelaufen. Versuch es bitte noch einmal.", "is-bad");
        }
      } finally {
        submitting = false;
        els.checkBtn.disabled = false;
      }
    });

    els.input.addEventListener("animationend", () => {
      els.input.classList.remove("is-shaking");
    });

    els.input.addEventListener("input", () => {
      if (els.feedback.textContent) setFeedback("");
    });

    els.hintBtn.addEventListener("click", () => {
      if (activeDay === null) return;
      const stored = getState(activeDay);
      if ((Number(stored.attempts) || 0) < MAX_ATTEMPTS) return;
      updateState(activeDay, { hint: true });
      els.hintBox.hidden = false;
      els.hintBtn.hidden = true;
      setFeedback("");
      els.hintBox.focus({ preventScroll: true });
      els.hintBox.scrollIntoView({
        block: "nearest",
        behavior: prefersReducedMotion() ? "auto" : "smooth"
      });
    });

    els.sheet.addEventListener("click", (event) => {
      if (event.target.closest("[data-close]")) closeSheet();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !els.sheet.hidden) closeSheet();
    });

    els.sheet.addEventListener("keydown", (event) => {
      if (event.key !== "Tab" || els.sheet.hidden) return;
      const focusable = Array.from(
        els.sheet.querySelectorAll('button, input, a[href], [tabindex]:not([tabindex="-1"])')
      ).filter((element) => !element.disabled && element.offsetParent !== null);
      if (!focusable.length) return;

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (!focusable.includes(document.activeElement)) {
        event.preventDefault();
        (event.shiftKey ? last : first).focus();
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });

    els.reset.addEventListener("click", () => {
      const confirmed = window.confirm("Möchtest du wirklich deinen gesamten Fortschritt zurücksetzen?");
      if (!confirmed) return;
      state = {};
      saveState();
      renderCalendar();
      renderProgress();
      toast("Fortschritt zurückgesetzt. Alles wieder wie am 1. Dezember.");
    });
  }

  /* ---------- Start ---------- */

  function init() {
    els.heroStatus.textContent = statusText();

    if (!DOORS.length) {
      els.calendar.innerHTML = '<p class="footer">Die Rätsel konnten nicht geladen werden.</p>';
      return;
    }

    renderCalendar();
    renderProgress();
    initSnow();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();
