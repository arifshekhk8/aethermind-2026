const day = 86_400_000;
const firstDate = Date.UTC(2024, 0, 1);
const toOffset = (isoDate) => (Date.parse(isoDate) - firstDate) / day;
const dateOptions = {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
};
const dateFormats = {
  en: new Intl.DateTimeFormat("en-GB", dateOptions),
  bn: new Intl.DateTimeFormat("bn-BD", dateOptions),
};
const isBangla = () => document.documentElement.lang === "bn";
const readingNumber = (value) => isBangla() ? String(value).replace(/[0-9]/g, (digit) => "০১২৩৪৫৬৭৮৯"[digit]) : String(value);

const stages = {
  fallow: { label: "Between seasons", bn: "মৌসুমের বিরতি", palette: "stubble" },
  boroStart: { label: "Boro transplanting", bn: "বোরো চারা রোপণ", palette: "planting" },
  boro: { label: "Boro growing", bn: "বোরো বাড়ছে", palette: "growth" },
  boroHarvest: { label: "Boro near harvest", bn: "বোরো কাটার সময় ঘনিয়ে এসেছে", palette: "harvest" },
  amanStart: { label: "Aman transplanting", bn: "আমন চারা রোপণ", palette: "planting" },
  aman: { label: "Aman growing", bn: "আমন বাড়ছে", palette: "growth" },
  amanHarvest: { label: "Aman near harvest", bn: "আমন কাটার সময় ঘনিয়ে এসেছে", palette: "harvest" },
  flood: { label: "Flooded", bn: "প্লাবিত", palette: "flood" },
  loss: { label: "Boro lost to the flood", bn: "বন্যায় বোরোর ক্ষতি", palette: "stubble" },
};

// Fixed, fictional readings for the public prototype.
const samples = [
  ["2024-01-01", 0.20, -17.0, "fallow"],
  ["2024-01-20", 0.25, -21.6, "boroStart"],
  ["2024-02-08", 0.44, -16.3, "boro"],
  ["2024-03-18", 0.78, -12.2, "boro"],
  ["2024-04-07", 0.62, -13.9, "boroHarvest"],
  ["2024-05-15", 0.20, -17.4, "fallow"],
  ["2024-07-25", 0.24, -21.5, "amanStart"],
  ["2024-08-15", 0.42, -16.5, "aman"],
  ["2024-09-24", 0.75, -12.8, "aman"],
  ["2024-10-20", 0.59, -14.1, "amanHarvest"],
  ["2024-12-01", 0.20, -17.2, "fallow"],
  ["2025-01-20", 0.25, -21.6, "boroStart"],
  ["2025-02-10", 0.48, -16.1, "boro"],
  ["2025-03-17", 0.76, -12.3, "boro"],
  ["2025-04-09", 0.64, -13.7, "boroHarvest"],
  ["2025-05-16", 0.19, -17.6, "fallow"],
  ["2025-07-25", 0.25, -21.4, "amanStart"],
  ["2025-08-16", 0.43, -16.0, "aman"],
  ["2025-09-26", 0.73, -12.9, "aman"],
  ["2025-10-21", 0.57, -14.0, "amanHarvest"],
  ["2025-12-02", 0.20, -17.0, "fallow"],
  ["2026-01-20", 0.24, -21.7, "boroStart"],
  ["2026-02-11", 0.47, -16.2, "boro"],
  ["2026-03-18", 0.77, -12.2, "boro"],
  ["2026-04-17", 0.62, -14.3, "boroHarvest"],
  ["2026-04-23", 0.55, -14.5, "boroHarvest"],
  ["2026-04-24", 0.06, -24.0, "flood"],
  ["2026-05-20", 0.08, -23.8, "flood"],
  ["2026-05-21", 0.16, -18.4, "loss"],
  ["2026-07-15", 0.19, -17.1, "fallow"],
  ["2026-07-25", 0.23, -21.4, "amanStart"],
  ["2026-08-16", 0.43, -16.2, "aman"],
  ["2026-09-26", 0.74, -12.6, "aman"],
  ["2026-10-20", 0.58, -14.2, "amanHarvest"],
  ["2026-11-30", 0.22, -17.0, "fallow"],
].map(([date, ndvi, radar, stage]) => ({ offset: toOffset(date), ndvi, radar, stage }));

const lastOffset = samples.at(-1).offset;
const floodStart = toOffset("2026-04-24");
const floodEnd = toOffset("2026-05-21");
const years = [2024, 2025, 2026];
function evidenceAt(offset) {
  const nextIndex = samples.findIndex((sample) => sample.offset > offset);
  if (nextIndex < 0) {
    return samples.at(-1);
  }

  const previous = samples[nextIndex - 1];
  const next = samples[nextIndex];
  const fraction = (offset - previous.offset) / (next.offset - previous.offset);
  return {
    offset,
    ndvi: previous.ndvi + (next.ndvi - previous.ndvi) * fraction,
    radar: previous.radar + (next.radar - previous.radar) * fraction,
    stage: previous.stage,
  };
}

function chartLine(context, points, color, width, dash = []) {
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) context.lineTo(...point);
  context.strokeStyle = color;
  context.lineWidth = width;
  context.setLineDash(dash);
  context.stroke();
  context.setLineDash([]);
}

function drawChart(canvas, timeline, reading) {
  const { width, height } = canvas.getBoundingClientRect();
  const scale = Math.min(window.devicePixelRatio || 1, 2);
  const context = canvas.getContext("2d");
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  context.setTransform(scale, 0, 0, scale, 0, 0);
  context.lineJoin = "round";
  const inset = Number.parseFloat(getComputedStyle(timeline).left) + 7;
  const top = 9;
  const bottom = height - 25;
  const x = (offset) => inset + (width - inset * 2) * offset / lastOffset;
  const y = (value) => bottom - value * (bottom - top);
  const ndviY = y;
  const radarY = (value) => y((value + 26) / 16);

  context.font = '13px "Anek Bangla", sans-serif';
  for (const year of years) {
    const start = toOffset(`${year}-01-01`);
    for (const [name, from, to] of [[isBangla() ? "বোরো" : "Boro", 19, 134], [isBangla() ? "আমন" : "Aman", 205, 334]]) {
      const bandStart = x(start + from);
      const bandEnd = x(Math.min(start + to, lastOffset));
      context.fillStyle = "#284e44";
      context.fillRect(bandStart, top, bandEnd - bandStart, bottom - top);
      if (width >= 650) {
        context.fillStyle = "#b8d8b3";
        context.textAlign = "center";
        context.fillText(name, (bandStart + bandEnd) / 2, top + 15);
      }
    }
    chartLine(context, [[x(start), top], [x(start), bottom]], "#34575a", 1);
    context.textAlign = "left";
    context.fillStyle = "#a9bdb8";
    context.fillText(readingNumber(year), x(start), height - 7);
  }

  context.fillStyle = "#1f6aa5";
  context.fillRect(x(floodStart), top, x(floodEnd) - x(floodStart), bottom - top);
  if (width >= 520) {
    context.textAlign = "right";
    context.fillStyle = "#cde0ef";
    context.fillText(isBangla() ? "আকস্মিক বন্যা, ২৪ এপ্রিল ২০২৬" : "Flash flood, 24 Apr 2026", x(floodStart) - 6, bottom - 5);
  }

  context.fillStyle = "#a9bdb8";
  context.textAlign = "right";
  for (const tick of [1, 0.5, 0]) context.fillText(readingNumber(tick), inset - 5, ndviY(tick) + 4);
  context.fillStyle = "#92c2e9";
  context.textAlign = "left";
  for (const tick of [-10, -18, -26]) {
    context.fillText(readingNumber(String(tick).replace("-", "−")), width - inset + 5, radarY(tick) + 4);
  }
  chartLine(context, samples.map(({ offset, radar }) => [x(offset), radarY(radar)]), "#92c2e9", 1.6, [5, 4]);
  chartLine(context, samples.map(({ offset, ndvi }) => [x(offset), ndviY(ndvi)]), "#70c26c", 2.5);

  const marker = x(reading.offset);
  chartLine(context, [[marker, top], [marker, bottom]], "#e3b505", 2);
  context.fillStyle = "#e3b505";
  context.beginPath();
  context.arc(marker, ndviY(reading.ndvi), 4, 0, Math.PI * 2);
  context.fill();
}

const timeline = document.querySelector("#evidence-date");
const chart = document.querySelector("#evidence-chart");
const map = document.querySelector("#field-map");
const mapDate = document.querySelector("#map-date");
const readout = document.querySelector("#evidence-readout");
const dateJumps = document.querySelectorAll("[data-evidence-jump]");
const stageText = document.createElement("strong");
let lastPalette = "flood";

function updateEvidence() {
  const reading = evidenceAt(timeline.valueAsNumber);
  const date = new Date(firstDate + reading.offset * day);
  const bangla = isBangla();
  const dateLabel = dateFormats[bangla ? "bn" : "en"].format(date);
  const stage = stages[reading.stage];
  const ndvi = readingNumber(reading.ndvi.toFixed(2));
  const radar = readingNumber(reading.radar.toFixed(1).replace("-", "−"));
  if (stage.palette !== lastPalette) {
    map.src = `assets/maps/plot-${stage.palette}.webp`;
    lastPalette = stage.palette;
  }
  drawChart(chart, timeline, reading);
  mapDate.dateTime = date.toISOString().slice(0, 10);
  mapDate.textContent = dateLabel;
  stageText.textContent = bangla ? stage.bn : stage.label;
  readout.replaceChildren(`${dateLabel} · `, stageText, ` · NDVI ${ndvi} · ${bangla ? "রাডার" : "Radar"} ${radar} dB`);
  timeline.setAttribute("aria-valuetext", `${dateLabel}, ${stageText.textContent}, NDVI ${ndvi}, ${bangla ? "রাডার" : "radar"} ${radar} dB`);
  for (const control of dateJumps) control.setAttribute("aria-pressed", String(control.dataset.evidenceJump === mapDate.dateTime));
}

for (const control of dateJumps) {
  control.disabled = false;
  control.addEventListener("click", () => {
    timeline.value = toOffset(control.dataset.evidenceJump);
    updateEvidence();
  });
}
timeline.max = lastOffset;
timeline.value = floodStart;
timeline.addEventListener("input", updateEvidence);
timeline.disabled = false;
window.addEventListener("resize", updateEvidence);
document.addEventListener("terraproof-language", updateEvidence);
document.fonts.ready.then(updateEvidence);
updateEvidence();
