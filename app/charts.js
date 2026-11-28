// RumahAnggaran charts: a monthly bar chart on <canvas> and a category
// donut as inline SVG. No libraries — both draw from plain numbers.
import { fmtShort } from "./store.js";

export function barChart(series, width, height) {
  const canvas = document.createElement("canvas");
  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const padL = 46, padB = 26, padT = 14, padR = 8;
  const max = Math.max(...series.map((s) => Math.max(s.income, s.spent))) * 1.08;
  const plotW = width - padL - padR;
  const plotH = height - padT - padB;
  const groupW = plotW / series.length;
  const barW = Math.min(26, (groupW - 18) / 2);

  ctx.font = "11px system-ui, sans-serif";
  ctx.fillStyle = "#64748b";
  ctx.strokeStyle = "#e2e8f0";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 4; i++) {
    const y = padT + (plotH * i) / 4;
    const val = max * (1 - i / 4);
    ctx.beginPath(); ctx.moveTo(padL, y); ctx.lineTo(width - padR, y); ctx.stroke();
    ctx.textAlign = "right";
    ctx.fillText(fmtShort(val), padL - 6, y + 4);
  }
  series.forEach((s, i) => {
    const cx = padL + groupW * i + groupW / 2;
    const inH = (s.income / max) * plotH;
    const spH = (s.spent / max) * plotH;
    ctx.fillStyle = "#2563eb";
    ctx.fillRect(cx - barW - 2, padT + plotH - inH, barW, inH);
    ctx.fillStyle = "#f59e0b";
    ctx.fillRect(cx + 2, padT + plotH - spH, barW, spH);
    ctx.fillStyle = "#334155";
    ctx.textAlign = "center";
    ctx.fillText(s.label, cx, height - 8);
  });
  return canvas;
}

export function donut(segments, size) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const cx = size / 2, cy = size / 2, r = size / 2 - 14, inner = r - 26;
  let angle = -Math.PI / 2;
  let paths = "";
  for (const seg of segments) {
    const frac = seg.value / total;
    const a0 = angle, a1 = angle + frac * Math.PI * 2;
    angle = a1;
    if (frac <= 0) continue;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const ix1 = cx + inner * Math.cos(a1), iy1 = cy + inner * Math.sin(a1);
    const ix0 = cx + inner * Math.cos(a0), iy0 = cy + inner * Math.sin(a0);
    paths += `<path d="M ${x0.toFixed(1)} ${y0.toFixed(1)} A ${r} ${r} 0 ${large} 1 ${x1.toFixed(1)} ${y1.toFixed(1)} L ${ix1.toFixed(1)} ${iy1.toFixed(1)} A ${inner} ${inner} 0 ${large} 0 ${ix0.toFixed(1)} ${iy0.toFixed(1)} Z" fill="${seg.color}"><title>${seg.name}: ${fmtShort(seg.value)}</title></path>`;
  }
  const mid = segments.reduce((s, x) => s + x.value, 0);
  return `<svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Donut pengeluaran per kategori">${paths}<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="15" font-weight="700" fill="#0f172a">${fmtShort(mid)}</text><text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="11" fill="#64748b">total belanja</text></svg>`;
}

export function legendRow(seg) {
  const pct = seg.total ? Math.round((seg.value / seg.total) * 100) : 0;
  return `<li><span class="dot" style="background:${seg.color}"></span><span class="lg-name">${seg.name}</span><span class="lg-val">${fmtShort(seg.value)}</span><span class="lg-pct">${pct}%</span></li>`;
}
