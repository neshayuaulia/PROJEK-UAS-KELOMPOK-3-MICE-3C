/* Accessible MICE - Venue Accesbility Checklist */
(() => {
"use strict";

const START_FROM_HTML_CHECKED = false;

const STORAGE_KEY = "accessible-mice-checklist-V1";
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => root.querySelectorAll(selector);
const el = (tag, className, text) => {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
};

const checklist = $("#checklist");
const cards = $$(".card", checklist);
if (!checklist || !cards.length) return;

const inputs = $$("input[type='checkbox']", checklist);
const steps = $$(".step .step");
const labelText = (input) => input.closest("label").textContent.trim();
const cardTitle = (card) => $("H2", card).textContent.trim();
const keyOf = (input) => `${cardTitle(input.closest(".card"))}|${labelText(input)}`;

 cards.forEach((card, index) => {
    const heading = $("h2", card);
    heading.id = heading.id || `card-title-${index + 1}`;
    card.setAttribute("aria-labelledby", heading.id);
  });

let saved = new Set();
  let hasSaved = false;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw !== null) {
      saved = new Set(JSON.parse(raw));
      hasSaved = true;
    }
  } catch (e) { /* storage tidak tersedia: lanjut tanpa menyimpan */ }

  const persist = () => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...saved])); } catch (e) {}
  };

    if (hasSaved) {
    inputs.forEach((input) => { input.checked = saved.has(keyOf(input)); });
  } else if (!START_FROM_HTML_CHECKED) {
    inputs.forEach((input) => { input.checked = false; });
  }
  saved = new Set(inputs.filter((input) => input.checked).map(keyOf));

const cardUI = cards.map((card) => {
    const total = $$("input[type='checkbox']", card).length;
    const wrap = el("div", "card-progress");
    const meter = el("div", "meter");
    meter.setAttribute("role", "progressbar");
    meter.setAttribute("aria-label", `Progres ${cardTitle(card)}`);
    meter.setAttribute("aria-valuemin", "0");
    meter.setAttribute("aria-valuemax", String(total));
    meter.setAttribute("aria-valuenow", "0");
    meter.append(el("span"));
    const count = el("p", "count");
    count.setAttribute("aria-hidden", "true");
    wrap.append(meter, count);
    card.append(wrap);
    return { card, meter, count };
  });

const results = el("section", "results container");
  results.id = "results";
  results.setAttribute("aria-labelledby", "results-title");
  results.innerHTML = `
    <div class="results-top">
      <div class="results-pct" id="results-pct" aria-hidden="true">0%</div>
      <div class="results-main">
        <h2 id="results-title">Your Evaluation</h2>
        <p id="results-status" aria-live="polite"></p>
        <div class="meter meter-lg" id="results-meter" role="progressbar"
             aria-label="Progres keseluruhan" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><span></span></div>
      </div>
      <button type="button" class="btn-reset" id="results-reset">Reset Checklist</button>
    </div>
    <div class="results-todo" id="results-todo"></div>`;
  checklist.after(results);

  const pctEl = $("#results-pct");
  const statusEl = $("#results-status");
  const meterEl = $("#results-meter");
  const todoEl = $("#results-todo");

 function update() {
    let done = 0;
    let total = 0;
    const todo = [];

    cardUI.forEach(({ card, meter, count }) => {
      const boxes = $$("input[type='checkbox']", card);
      const checked = boxes.filter((b) => b.checked).length;
      done += checked;
      total += boxes.length;

      meter.setAttribute("aria-valuenow", String(checked));
      meter.setAttribute("aria-valuetext", `${checked} dari ${boxes.length} terpenuhi`);
      meter.firstElementChild.style.width = `${(checked / boxes.length) * 100}%`;
      count.textContent = `${checked} dari ${boxes.length} terpenuhi`;

      const missing = boxes.filter((b) => !b.checked).map(labelText);
      if (missing.length) todo.push({ title: cardTitle(card), items: missing });
    });

    const pct = Math.round((done / total) * 100);
    pctEl.textContent = `${pct}%`;
    meterEl.setAttribute("aria-valuenow", String(pct));
    meterEl.firstElementChild.style.width = `${pct}%`;

    if (done === 0) {
      statusEl.textContent = "Mulai centang kriteria di atas untuk melihat hasil evaluasi.";
    } else if (pct < 50) {
      statusEl.textContent = `${done} dari ${total} kriteria terpenuhi (${pct}%). Banyak aspek yang masih perlu diperbaiki.`;
    } else if (pct < 100) {
      statusEl.textContent = `${done} dari ${total} kriteria terpenuhi (${pct}%). Sudah baik, beberapa aspek masih perlu diperbaiki.`;
    } else {
      statusEl.textContent = `Semua ${total} kriteria terpenuhi (100%). Venue Anda siap menyambut semua peserta.`;
    }

    // Daftar "Areas to Improve" (langkah 03: Evaluate)
    todoEl.replaceChildren();
    if (done > 0 && todo.length) {
      todoEl.append(el("h3", "results-todo-title", "Areas to Improve"));
      todo.forEach((group) => {
        const box = el("div", "todo-group");
        const list = el("ul");
        group.items.forEach((text) => list.append(el("li", "", text)));
        box.append(el("h4", "", group.title), list);
        todoEl.append(box);
      });
    }

 const current = done === 0 ? 0 : done === total ? 2 : 1;
    steps.forEach((step, index) => {
      step.classList.toggle("is-current", index === current);
      if (index === current) step.setAttribute("aria-current", "step");
      else step.removeAttribute("aria-current");
    });
  }

checklist.addEventListener("change", (event) => {
    const input = event.target;
    if (!input.matches("input[type='checkbox']")) return;
    if (input.checked) saved.add(keyOf(input));
    else saved.delete(keyOf(input));
    persist();
    update();
  });

  $("#results-reset").addEventListener("click", () => {
    inputs.forEach((input) => { input.checked = false; });
    saved.clear();
    persist();
    update();
  });

const explore = $(".explore");
  if (explore) {
    explore.addEventListener("click", () => {
      checklist.setAttribute("tabindex", "-1");
      checklist.focus({ preventScroll: true });
    });
  }

  update();
})();
