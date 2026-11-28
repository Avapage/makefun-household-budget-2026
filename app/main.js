// RumahAnggaran router: hash routes, one page per section, and the
// wiring that makes every form and button on the page actually work.
import { loadState, saveState, addTransaction, deleteTransaction, setBudget, toggleBill, addToGoal, addGoal, CATEGORIES } from "./store.js";
import { renderDashboard, mountDashboardCharts, renderTransactions, renderBudgets, renderBills, renderGoals, renderReports, mountReportCharts } from "./views.js";

let state = loadState();
const app = document.getElementById("app");

const ROUTES = [
  { hash: "#/", name: "Dasbor", render: renderDashboard, mount: mountDashboardCharts },
  { hash: "#/transactions", name: "Transaksi", render: (s) => renderTransactions(s, currentFilter), mount: wireTransactions },
  { hash: "#/budgets", name: "Anggaran", render: renderBudgets, mount: wireBudgets },
  { hash: "#/bills", name: "Tagihan", render: renderBills, mount: wireBills },
  { hash: "#/goals", name: "Target", render: renderGoals, mount: wireGoals },
  { hash: "#/reports", name: "Laporan", render: renderReports, mount: mountReportCharts },
];

let currentFilter = "";

function route() {
  const hash = location.hash || "#/";
  const hit = ROUTES.find((r) => hash === r.hash || hash.startsWith(r.hash + "?") || (r.hash === "#/transactions" && hash.startsWith("#/transactions"))) || ROUTES[0];
  if (hit.hash === "#/transactions") {
    const q = new URLSearchParams(hash.split("?")[1] || "");
    currentFilter = q.get("cat") || "";
  }
  document.querySelectorAll("nav a").forEach((a) => {
    a.classList.toggle("active", a.getAttribute("href") === hit.hash);
    if (a.getAttribute("href") === hit.hash) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  app.innerHTML = hit.render(state);
  if (hit.mount) hit.mount(state);
  window.scrollTo(0, 0);
}

function rerender() { route(); }

function wireTransactions() {
  const form = document.getElementById("tx-form");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    addTransaction(state, {
      date: fd.get("date"),
      label: String(fd.get("label")).trim(),
      category: fd.get("category"),
      amount: Math.round(Number(fd.get("amount"))),
    });
    rerender();
  });
  const filter = document.getElementById("tx-filter");
  if (filter) filter.addEventListener("change", () => {
    location.hash = filter.value ? "#/transactions?cat=" + filter.value : "#/transactions";
  });
  app.querySelectorAll("[data-del]").forEach((btn) => btn.addEventListener("click", () => {
    if (confirm("Hapus transaksi ini?")) { deleteTransaction(state, btn.dataset.del); rerender(); }
  }));
}

function wireBudgets() {
  const form = document.getElementById("budget-form");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    for (const c of CATEGORIES) setBudget(state, c.id, Number(fd.get(c.id)));
    saveState(state);
    rerender();
  });
}

function wireBills() {
  app.querySelectorAll("[data-bill]").forEach((btn) => btn.addEventListener("click", () => {
    toggleBill(state, btn.dataset.bill);
    rerender();
  }));
}

function wireGoals() {
  app.querySelectorAll(".goal-form[data-goal]").forEach((form) => form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    addToGoal(state, form.dataset.goal, Number(fd.get("amount")));
    rerender();
  }));
  const form = document.getElementById("goal-form");
  if (form) form.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(form);
    addGoal(state, String(fd.get("name")).trim(), Number(fd.get("target")));
    rerender();
  });
}

document.getElementById("reset-demo").addEventListener("click", () => {
  if (confirm("Kembalikan semua angka ke data awal November 2026?")) {
    localStorage.removeItem("rumahanggaran-v1");
    state = loadState();
    rerender();
  }
});

window.addEventListener("hashchange", route);
route();
