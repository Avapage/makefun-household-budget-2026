// RumahAnggaran store: loads the seed data, keeps every change in
// localStorage, and answers every "how much" question the views ask.
import { HOUSEHOLD, INCOME, CATEGORIES, SAVINGS_TARGET, BILLS, GOALS, TRANSACTIONS, MONTHLY_TOTALS, TIPS } from "./data.js";

const STORAGE_KEY = "rumahanggaran-v1";

export const fmtRp = (n) =>
  "Rp " + Math.round(n).toLocaleString("id-ID");

export const fmtShort = (n) => {
  if (Math.abs(n) >= 1000000) return "Rp " + (n / 1000000).toLocaleString("id-ID", { maximumFractionDigits: 1 }) + " jt";
  if (Math.abs(n) >= 1000) return "Rp " + Math.round(n / 1000) + " rb";
  return fmtRp(n);
};

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.transactions)) return parsed;
    }
  } catch (_) { /* corrupted storage: fall back to the seed */ }
  return seedState();
}

export function seedState() {
  return {
    transactions: TRANSACTIONS.map((t) => ({ ...t })),
    bills: BILLS.map((b) => ({ ...b })),
    goals: GOALS.map((g) => ({ ...g })),
    budgets: Object.fromEntries(CATEGORIES.map((c) => [c.id, c.budget])),
  };
}

export function saveState(state) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (_) { /* storage full or blocked */ }
}

export function resetState() {
  localStorage.removeItem(STORAGE_KEY);
  return seedState();
}

export const totalIncome = () => INCOME.reduce((s, i) => s + i.amount, 0);

export function spentIn(state, categoryId) {
  return state.transactions
    .filter((t) => t.category === categoryId && t.amount > 0)
    .reduce((s, t) => s + t.amount, 0);
}

export function totalSpent(state) {
  return state.transactions
    .filter((t) => t.amount > 0)
    .reduce((s, t) => s + t.amount, 0);
}

export function budgetTotal(state) {
  return Object.values(state.budgets).reduce((s, b) => s + b, 0);
}

export function categoryById(id) {
  return CATEGORIES.find((c) => c.id === id) || { id, name: id, icon: "•", color: "#64748b" };
}

export function groupTotals(state) {
  const out = { needs: 0, wants: 0 };
  for (const c of CATEGORIES) out[c.group] += spentIn(state, c.id);
  return out;
}

export function savingsSoFar(state) {
  return totalIncome() - totalSpent(state);
}

export function savingsRate(state) {
  return Math.max(0, Math.round((savingsSoFar(state) / totalIncome()) * 100));
}

export function monthlySeries(state) {
  const current = {
    month: HOUSEHOLD.month, label: "Nov",
    income: totalIncome(), spent: totalSpent(state),
  };
  return [...MONTHLY_TOTALS, current];
}

export function upcomingBills(state, todayDay) {
  return state.bills
    .filter((b) => !b.paid)
    .sort((a, b) => a.due - b.due)
    .map((b) => ({ ...b, overdue: b.due < todayDay }));
}

export function billsDueTotal(state) {
  return state.bills.filter((b) => !b.paid).reduce((s, b) => s + b.amount, 0);
}

export function addTransaction(state, tx) {
  const id = "u" + Date.now().toString(36);
  state.transactions.unshift({ id, ...tx });
  saveState(state);
  return id;
}

export function deleteTransaction(state, id) {
  state.transactions = state.transactions.filter((t) => t.id !== id);
  saveState(state);
}

export function setBudget(state, categoryId, amount) {
  state.budgets[categoryId] = Math.max(0, Math.round(amount));
  saveState(state);
}

export function toggleBill(state, id) {
  const bill = state.bills.find((b) => b.id === id);
  if (bill) { bill.paid = !bill.paid; saveState(state); }
}

export function addToGoal(state, id, amount) {
  const goal = state.goals.find((g) => g.id === id);
  if (goal) {
    goal.saved = Math.min(goal.target, goal.saved + Math.max(0, amount));
    saveState(state);
  }
}

export function addGoal(state, name, target) {
  const id = "g" + Date.now().toString(36);
  state.goals.push({ id, name, target: Math.max(1, Math.round(target)), saved: 0, note: "Target baru" });
  saveState(state);
  return id;
}

export { HOUSEHOLD, INCOME, CATEGORIES, SAVINGS_TARGET, TIPS };
