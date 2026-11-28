// RumahAnggaran views: one render function per page. Every page is
// reached from the top nav; every number comes from the store.
import {
  HOUSEHOLD, INCOME, CATEGORIES, SAVINGS_TARGET, TIPS,
  fmtRp, fmtShort, totalIncome, spentIn, totalSpent, budgetTotal,
  categoryById, groupTotals, savingsSoFar, savingsRate, monthlySeries,
  upcomingBills, billsDueTotal,
} from "./store.js";
import { barChart, donut, legendRow } from "./charts.js";

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

function progressBar(pct, color) {
  const p = Math.max(0, Math.min(100, pct));
  return `<div class="bar"><span style="width:${p}%;background:${color || "#2563eb"}"></span></div>`;
}

function categoryRow(state, c) {
  const spent = spentIn(state, c.id);
  const pct = c.budget ? Math.round((spent / state.budgets[c.id]) * 100) : 0;
  const over = spent > state.budgets[c.id];
  return `<a class="cat-row" href="#/budgets">
    <span class="cat-ic" style="background:${c.color}1a;color:${c.color}">${c.icon}</span>
    <span class="cat-main"><span class="cat-name">${c.name}</span>${progressBar(pct, over ? "#dc2626" : c.color)}</span>
    <span class="cat-nums"><b>${fmtShort(spent)}</b><span>dari ${fmtShort(state.budgets[c.id])} · ${pct}%</span>${over ? '<em class="over">melewati anggaran</em>' : ""}</span>
  </a>`;
}

export function renderDashboard(state) {
  const income = totalIncome();
  const spent = totalSpent(state);
  const left = income - spent;
  const rate = savingsRate(state);
  const groups = groupTotals(state);
  const bills = upcomingBills(state, 28);
  const due = billsDueTotal(state);
  const series = monthlySeries(state);
  const recent = state.transactions.slice(0, 6);

  return `
  <section class="hero">
    <div>
      <p class="eyebrow">${HOUSEHOLD.monthLabel} · ${HOUSEHOLD.city}</p>
      <h1>Anggaran ${HOUSEHOLD.name}</h1>
      <p class="lede">Satu halaman untuk seluruh uang keluarga: pemasukan, belanja, tagihan, dan tabungan — semua angka di bawah ini nyata dan bisa diubah.</p>
    </div>
    <div class="hero-card">
      <span>Sisa untuk dibelanjakan</span>
      <strong>${fmtRp(left)}</strong>
      <span>dari pemasukan ${fmtRp(income)}</span>
    </div>
  </section>

  <section class="cards">
    <div class="card"><span>Pemasukan</span><strong>${fmtRp(income)}</strong><small>2 gaji · diterima 25 &amp; 28 Nov</small></div>
    <div class="card"><span>Belanja bulan ini</span><strong>${fmtRp(spent)}</strong><small>${state.transactions.filter((t) => t.amount > 0).length} transaksi tercatat</small></div>
    <div class="card"><span>Tabungan bulan ini</span><strong>${fmtRp(savingsSoFar(state))}</strong><small>tingkat menabung ${rate}% dari pemasukan</small></div>
    <div class="card"><span>Tagihan belum dibayar</span><strong>${fmtRp(due)}</strong><small>${bills.length} tagihan · jatuh tempo terdekat ${bills[0] ? "tgl " + bills[0].due : "—"}</small></div>
  </section>

  <section class="grid-2">
    <div class="panel">
      <div class="panel-head"><h2>Belanja per kategori</h2><a href="#/budgets">Atur anggaran →</a></div>
      <div class="cat-list">${CATEGORIES.map((c) => categoryRow(state, c)).join("")}</div>
      <p class="note">Kebutuhan ${fmtShort(groups.needs)} · Keinginan ${fmtShort(groups.wants)} · target tabungan ${fmtShort(SAVINGS_TARGET)} per bulan.</p>
    </div>
    <div class="panel">
      <div class="panel-head"><h2>Arus 6 bulan terakhir</h2><a href="#/reports">Laporan lengkap →</a></div>
      <div class="chart" data-chart="bars"></div>
      <p class="legend"><span><i style="background:#2563eb"></i>Pemasukan</span><span><i style="background:#f59e0b"></i>Belanja</span></p>
      <p class="note">November masih berjalan — belanja tercatat sampai 27 November.</p>
    </div>
  </section>

  <section class="grid-2">
    <div class="panel">
      <div class="panel-head"><h2>Transaksi terakhir</h2><a href="#/transactions">Semua transaksi →</a></div>
      <table class="tbl"><tbody>
        ${recent.map((t) => `<tr><td>${t.date.slice(8)} Nov</td><td>${esc(t.label)}</td><td class="r ${t.amount < 0 ? "in" : ""}">${t.amount < 0 ? "+" : "−"}${fmtRp(Math.abs(t.amount))}</td></tr>`).join("")}
      </tbody></table>
    </div>
    <div class="panel">
      <div class="panel-head"><h2>Tagihan mendesak</h2><a href="#/bills">Semua tagihan →</a></div>
      <ul class="bill-list">
        ${bills.slice(0, 4).map((b) => `<li><span>${esc(b.name)}</span><span>${fmtRp(b.amount)} · tgl ${b.due}</span></li>`).join("") || "<li>Semua tagihan sudah dibayar.</li>"}
      </ul>
      <div class="panel-head" style="margin-top:18px"><h2>Target tabungan</h2><a href="#/goals">Semua target →</a></div>
      <ul class="goal-list">
        ${state.goals.slice(0, 2).map((g) => `<li><span>${esc(g.name)}</span>${progressBar(Math.round((g.saved / g.target) * 100), "#16a34a")}<span>${fmtShort(g.saved)} dari ${fmtShort(g.target)}</span></li>`).join("")}
      </ul>
    </div>
  </section>

  <section class="panel tips">
    <h2>Catatan untuk keluarga</h2>
    <ul>${TIPS.slice(0, 2).map((t) => `<li><b>${t.title}.</b> ${t.body}</li>`).join("")}</ul>
  </section>`;
}

export function mountDashboardCharts(state) {
  const host = document.querySelector('[data-chart="bars"]');
  if (host) host.appendChild(barChart(monthlySeries(state), 560, 240));
}

export function renderTransactions(state, filter) {
  const cats = [{ id: "", name: "Semua kategori" }, ...CATEGORIES];
  const list = state.transactions.filter((t) => !filter || t.category === filter);
  const spent = list.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0);
  return `
  <section class="page-head"><div><p class="eyebrow">${HOUSEHOLD.monthLabel}</p><h1>Transaksi</h1>
  <p class="lede">Setiap rupiah yang keluar dan masuk, tercatat. Tambah transaksi baru di bawah — angka di dasbor ikut berubah.</p></div></section>

  <section class="panel">
    <form id="tx-form" class="form-grid">
      <label>Tanggal<input type="date" name="date" value="2026-11-28" required></label>
      <label>Keterangan<input type="text" name="label" placeholder="cth. Belanja mingguan" required maxlength="80"></label>
      <label>Kategori<select name="category">${CATEGORIES.map((c) => `<option value="${c.id}">${c.name}</option>`).join("")}</select></label>
      <label>Jumlah (Rp)<input type="number" name="amount" min="1000" step="1000" placeholder="150000" required></label>
      <button class="btn" type="submit">+ Tambah transaksi</button>
    </form>
  </section>

  <section class="panel">
    <div class="panel-head"><h2>${list.length} transaksi · total belanja ${fmtRp(spent)}</h2>
    <select id="tx-filter" aria-label="Saring kategori">${cats.map((c) => `<option value="${c.id}" ${c.id === filter ? "selected" : ""}>${c.name}</option>`).join("")}</select></div>
    <table class="tbl"><thead><tr><th>Tanggal</th><th>Keterangan</th><th>Kategori</th><th class="r">Jumlah</th><th></th></tr></thead><tbody>
      ${list.map((t) => `<tr><td>${t.date}</td><td>${esc(t.label)}</td><td>${categoryById(t.category).name}</td><td class="r ${t.amount < 0 ? "in" : ""}">${t.amount < 0 ? "+" : "−"}${fmtRp(Math.abs(t.amount))}</td><td class="r"><button class="linklike" data-del="${t.id}">Hapus</button></td></tr>`).join("")}
    </tbody></table>
  </section>`;
}

export function renderBudgets(state) {
  const total = budgetTotal(state);
  const spent = totalSpent(state);
  return `
  <section class="page-head"><div><p class="eyebrow">${HOUSEHOLD.monthLabel}</p><h1>Anggaran Bulanan</h1>
  <p class="lede">Total anggaran ${fmtRp(total)} dari pemasukan ${fmtRp(totalIncome())}. Ubah angka anggaran apa pun — sisa dan persentase dihitung ulang langsung.</p></div></section>

  <section class="grid-2">
    <div class="panel">
      <div class="panel-head"><h2>Aturan 50 · 30 · 20</h2></div>
      ${(() => { const g = groupTotals(state); const inc = totalIncome();
        return `<p class="rule"><span>Kebutuhan</span><b>${Math.round((g.needs / inc) * 100)}%</b><span>target 50%</span></p>${progressBar((g.needs / inc) * 100, "#2563eb")}
        <p class="rule"><span>Keinginan</span><b>${Math.round((g.wants / inc) * 100)}%</b><span>target 30%</span></p>${progressBar((g.wants / inc) * 100, "#db2777")}
        <p class="rule"><span>Tabungan</span><b>${savingsRate(state)}%</b><span>target 20%</span></p>${progressBar(savingsRate(state), "#16a34a")}`; })()}
      <p class="note">Bulan ini tabungan ${savingsRate(state)}% — ${savingsRate(state) >= 20 ? "di atas target 20%, bagus." : "di bawah target 20%. Potong dari keinginan dulu."}</p>
    </div>
    <div class="panel">
      <div class="panel-head"><h2>Ubah anggaran</h2></div>
      <form id="budget-form" class="budget-form">
        ${CATEGORIES.map((c) => `<label>${c.name}<span><input type="number" name="${c.id}" value="${state.budgets[c.id]}" min="0" step="50000"> <small>terpakai ${fmtShort(spentIn(state, c.id))}</small></span></label>`).join("")}
        <button class="btn" type="submit">Simpan anggaran</button>
      </form>
    </div>
  </section>

  <section class="panel">
    <div class="panel-head"><h2>Rincian per kategori</h2><span>${fmtRp(spent)} dari ${fmtRp(total)} terpakai</span></div>
    <div class="cat-list">${CATEGORIES.map((c) => categoryRow(state, c)).join("")}</div>
  </section>`;
}

export function renderBills(state) {
  const paid = state.bills.filter((b) => b.paid);
  const unpaid = state.bills.filter((b) => !b.paid);
  const row = (b) => `<li class="${b.paid ? "done" : ""}">
    <span class="bill-main"><b>${esc(b.name)}</b><small>${esc(b.note)} · jatuh tempo tanggal ${b.due}</small></span>
    <span class="bill-amt">${fmtRp(b.amount)}</span>
    <button class="btn ${b.paid ? "ghost" : ""}" data-bill="${b.id}">${b.paid ? "Sudah dibayar ✓" : "Tandai dibayar"}</button>
  </li>`;
  return `
  <section class="page-head"><div><p class="eyebrow">${HOUSEHOLD.monthLabel}</p><h1>Tagihan &amp; Langganan</h1>
  <p class="lede">${unpaid.length} tagihan belum dibayar senilai ${fmtRp(billsDueTotal(state))}. Tandai yang sudah lunas — daftar ini ikut berubah.</p></div></section>
  <section class="panel"><div class="panel-head"><h2>Belum dibayar (${unpaid.length})</h2></div>
    <ul class="bill-list big">${unpaid.sort((a, b) => a.due - b.due).map(row).join("") || "<li>Semua tagihan sudah dibayar.</li>"}</ul></section>
  <section class="panel"><div class="panel-head"><h2>Sudah dibayar (${paid.length})</h2></div>
    <ul class="bill-list big">${paid.map(row).join("")}</ul></section>`;
}

export function renderGoals(state) {
  const totalSaved = state.goals.reduce((s, g) => s + g.saved, 0);
  const totalTarget = state.goals.reduce((s, g) => s + g.target, 0);
  return `
  <section class="page-head"><div><p class="eyebrow">Tabungan keluarga</p><h1>Target Tabungan</h1>
  <p class="lede">${fmtRp(totalSaved)} terkumpul dari target ${fmtRp(totalTarget)}. Tambah setoran ke target mana pun, atau buat target baru.</p></div></section>
  <section class="grid-2">
    ${state.goals.map((g) => { const pct = Math.round((g.saved / g.target) * 100);
      return `<div class="panel goal-card"><div class="panel-head"><h2>${esc(g.name)}</h2><b>${pct}%</b></div>
      ${progressBar(pct, "#16a34a")}
      <p class="goal-nums"><b>${fmtRp(g.saved)}</b> dari ${fmtRp(g.target)}</p>
      <p class="note">${esc(g.note)}</p>
      <form class="goal-form" data-goal="${g.id}"><label>Tambah setoran (Rp)<input type="number" name="amount" min="10000" step="10000" placeholder="250000" required></label><button class="btn" type="submit">Setor</button></form>
      </div>`; }).join("")}
    <div class="panel goal-card new">
      <div class="panel-head"><h2>Target baru</h2></div>
      <form id="goal-form" class="goal-form"><label>Nama target<input type="text" name="name" placeholder="cth. DP rumah" required maxlength="60"></label>
      <label>Target (Rp)<input type="number" name="target" min="100000" step="100000" placeholder="20000000" required></label>
      <button class="btn" type="submit">+ Buat target</button></form>
    </div>
  </section>`;
}

export function renderReports(state) {
  const series = monthlySeries(state);
  const segs = CATEGORIES.map((c) => ({ name: c.name, value: spentIn(state, c.id), color: c.color })).filter((s) => s.value > 0);
  const segTotal = segs.reduce((s, x) => s + x.value, 0);
  const top = [...segs].sort((a, b) => b.value - a.value).slice(0, 3);
  // November is still running, so "most frugal month" and the monthly
  // average count only the five finished months (June–October).
  const finished = series.slice(0, -1);
  const avgSpent = Math.round(finished.reduce((s, m) => s + m.spent, 0) / finished.length);
  const best = finished.reduce((a, b) => (b.spent < a.spent ? b : a));
  return `
  <section class="page-head"><div><p class="eyebrow">Juni – November 2026</p><h1>Laporan</h1>
  <p class="lede">Enam bulan arus kas keluarga dalam satu halaman: tren bulanan, pembagian belanja, dan tiga pengeluaran terbesar bulan ini.</p></div></section>

  <section class="cards">
    <div class="card"><span>Rata-rata belanja / bulan</span><strong>${fmtRp(avgSpent)}</strong><small>5 bulan penuh terakhir</small></div>
    <div class="card"><span>Bulan paling hemat</span><strong>${best.label} 2026</strong><small>belanja ${fmtRp(best.spent)}</small></div>
    <div class="card"><span>Total ditabung 6 bulan</span><strong>${fmtRp(series.reduce((s, m) => s + (m.income - m.spent), 0))}</strong><small>pemasukan dikurangi belanja</small></div>
  </section>

  <section class="grid-2">
    <div class="panel"><div class="panel-head"><h2>Pemasukan vs belanja</h2></div>
      <div class="chart" data-chart="bars"></div>
      <p class="legend"><span><i style="background:#2563eb"></i>Pemasukan</span><span><i style="background:#f59e0b"></i>Belanja</span></p></div>
    <div class="panel"><div class="panel-head"><h2>Belanja November per kategori</h2></div>
      <div class="donut-wrap">${donut(segs, 220)}
      <ul class="legend-list">${segs.map((s) => legendRow({ ...s, total: segTotal })).join("")}</ul></div></div>
  </section>

  <section class="grid-2">
    <div class="panel"><div class="panel-head"><h2>Tiga pengeluaran terbesar</h2></div>
      <ol class="top-list">${top.map((s, i) => `<li><b>${i + 1}. ${s.name}</b><span>${fmtRp(s.value)} · ${Math.round((s.value / segTotal) * 100)}% dari belanja</span></li>`).join("")}</ol>
      <p class="note">Sewa rumah tetap yang terbesar — wajar, 23% dari pemasukan untuk tempat tinggal.</p></div>
    <div class="panel tips"><h2>Yang bisa diperbaiki</h2>
      <ul>${TIPS.map((t) => `<li><b>${t.title}.</b> ${t.body}</li>`).join("")}</ul></div>
  </section>`;
}

export function mountReportCharts(state) {
  const host = document.querySelector('[data-chart="bars"]');
  if (host) host.appendChild(barChart(monthlySeries(state), 560, 240));
}
