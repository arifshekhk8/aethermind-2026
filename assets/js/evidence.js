const day = 86_400_000;
const firstDate = Date.UTC(2024, 0, 1);
const toOffset = (isoDate) => (Date.parse(isoDate) - firstDate) / day;
const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const stages = {
  fallow: { label: "Between seasons", palette: "stubble" },
  boroStart: { label: "Boro transplanting", palette: "planting" },
  boro: { label: "Boro growing", palette: "growth" },
  boroHarvest: { label: "Boro near harvest", palette: "harvest" },
  amanStart: { label: "Aman transplanting", palette: "planting" },
  aman: { label: "Aman growing", palette: "growth" },
  amanHarvest: { label: "Aman near harvest", palette: "harvest" },
  flood: { label: "Flooded", palette: "flood" },
  loss: { label: "Boro lost to the flood", palette: "stubble" },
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
const mapPalettes = {
  stubble: ["#ac8955", "#bc9c59", "#c1a65a", "#a9a254", "#8c994f"],
  planting: ["#959d52", "#a29c59", "#6e8c60", "#7f9b5d", "#779968"],
  growth: ["#4b903b", "#659c46", "#82ac4d", "#286a3b", "#508b43"],
  harvest: ["#739752", "#94a653", "#a1a957", "#b5a758", "#65894c"],
  flood: ["#1f6aa5", "#3979ae", "#3879a8", "#2d6c9a", "#4d87b0"],
  trees: ["#3f783e", "#508840", "#32693c", "#487d43", "#568944"],
};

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

function pointBetween([startX, startY], [endX, endY], portion) {
  return [startX + (endX - startX) * portion, startY + (endY - startY) * portion];
}

function mapTiles() {
  const columns = 18;
  const rows = 13;
  const cell = 36;
  let seed = 3187;
  function variation() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  const vertices = Array.from({ length: rows + 1 }, (_, row) =>
    Array.from({ length: columns + 1 }, (_, column) => {
      const edge = row === 0 || row === rows || column === 0 || column === columns;
      return edge
        ? [column * cell, row * cell]
        : [column * cell + 14 * (variation() - 0.5), row * cell + 14 * (variation() - 0.5)];
    })
  );
  const woodland = [[89, 329, 54], [248, 75, 44], [570, 117, 51], [418, 430, 44]];
  const tiles = [];

  for (let row = 0; row < rows; row += 1) {
    for (let column = 0; column < columns; column += 1) {
      const x = (column + 0.5) * cell;
      const y = (row + 0.5) * cell;
      const bank = y - (72 + 0.4 * x + 32 * Math.sin(x / 91));
      const isPlot = row === 8 && column === 12;
      const river = Math.abs(bank) < 24 && !isPlot;
      const trees = !isPlot && woodland.some(([cx, cy, radius]) => Math.hypot(x - cx, y - cy) < radius);
      const floodplain = isPlot || (bank > 20 && x > 245 && y < 430);
      const slices = river || trees ? 1 : 2 + (variation() > 0.55);
      const topLeft = vertices[row][column];
      const topRight = vertices[row][column + 1];
      const bottomRight = vertices[row + 1][column + 1];
      const bottomLeft = vertices[row + 1][column];
      const verticalSlices = variation() < 0.55 && !isPlot;
      const corners = verticalSlices
        ? [topLeft, topRight, bottomRight, bottomLeft]
        : [topRight, bottomRight, bottomLeft, topLeft];
      const [a, b, c, d] = corners;

      for (let slice = 0; slice < slices; slice += 1) {
        const start = slice / slices;
        const end = (slice + 1) / slices;
        tiles.push({
          points: [pointBetween(a, b, start), pointBetween(a, b, end),
            pointBetween(d, c, end), pointBetween(d, c, start)],
          river,
          trees,
          floodplain,
          selected: isPlot && slice === 1,
          colorIndex: Math.floor(variation() * 5),
          yearRound: variation() < 0.14,
        });
      }
    }
  }
  return tiles;
}

function tracePolygon(context, points) {
  context.beginPath();
  context.moveTo(...points[0]);
  for (const point of points.slice(1)) {
    context.lineTo(...point);
  }
  context.closePath();
}

function tileFill(tile, stage) {
  if (tile.river) return "#3b7fb6";
  if (tile.trees) return mapPalettes.trees[tile.colorIndex];
  if (stage.palette === "flood") {
    const palette = tile.floodplain ? "flood" : "harvest";
    return mapPalettes[palette][tile.colorIndex];
  }
  const palette = tile.yearRound && !tile.selected ? "growth" : stage.palette;
  return mapPalettes[palette][tile.colorIndex];
}

function drawMap(context, tiles, stage) {
  context.fillStyle = "#0e2f33";
  context.fillRect(0, 0, 648, 468);
  context.lineWidth = 1.15;
  context.lineJoin = "round";
  context.strokeStyle = "#0e2f33";
  for (const tile of tiles) {
    tracePolygon(context, tile.points);
    context.fillStyle = tileFill(tile, stage);
    context.fill();
    if (!tile.river) context.stroke();
  }

  const plot = tiles.find((tile) => tile.selected);
  tracePolygon(context, plot.points);
  context.strokeStyle = "#e3b505";
  context.lineWidth = 3.5;
  context.stroke();
  context.beginPath();
  context.moveTo(...plot.points[1]);
  context.lineTo(427, 268);
  context.stroke();
  context.fillStyle = "#f8faf6";
  context.beginPath();
  context.roundRect(282, 223, 148, 50, 7);
  context.fill();
  context.fillStyle = "#0e2f33";
  context.font = '700 18px "Anek Bangla", sans-serif';
  context.fillText("Plot P-0456", 294, 244);
  context.fillStyle = "#4a615d";
  context.font = '15px "Anek Bangla", sans-serif';
  context.fillText("0.27 ha, half share", 294, 263);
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
  const ndviY = (value) => y(value / 0.9);
  const radarY = (value) => y((value + 26) / 16);

  context.font = '13px "Anek Bangla", sans-serif';
  for (const year of years) {
    const start = toOffset(`${year}-01-01`);
    for (const [name, from, to] of [["Boro", 19, 134], ["Aman", 205, 334]]) {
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
    context.fillText(year, x(start), height - 7);
  }

  context.fillStyle = "#1f6aa5";
  context.fillRect(x(floodStart), top, x(floodEnd) - x(floodStart), bottom - top);
  if (width >= 520) {
    context.textAlign = "right";
    context.fillStyle = "#cde0ef";
    context.fillText("Flash flood, 24 Apr 2026", x(floodStart) - 6, bottom - 5);
  }

  context.fillStyle = "#a9bdb8";
  context.textAlign = "right";
  context.fillText("0.8", inset - 5, ndviY(0.8) + 4);
  context.fillText("0.2", inset - 5, ndviY(0.2) + 4);
  context.fillStyle = "#92c2e9";
  context.textAlign = "left";
  context.fillText("−12", width - inset + 5, radarY(-12) + 4);
  context.fillText("−24", width - inset + 5, radarY(-24) + 4);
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
const mapContext = map.getContext("2d");
const fieldTiles = mapTiles();
const stageText = document.createElement("strong");
let lastStage;

function updateEvidence() {
  const reading = evidenceAt(timeline.valueAsNumber);
  const date = new Date(firstDate + reading.offset * day);
  const dateLabel = dateFormat.format(date);
  const stage = stages[reading.stage];
  const ndvi = reading.ndvi.toFixed(2);
  const radar = reading.radar.toFixed(1).replace("-", "−");
  if (stage !== lastStage) {
    drawMap(mapContext, fieldTiles, stage);
    lastStage = stage;
  }
  drawChart(chart, timeline, reading);
  mapDate.dateTime = date.toISOString().slice(0, 10);
  mapDate.textContent = dateLabel;
  stageText.textContent = stage.label;
  readout.replaceChildren(`${dateLabel} · `, stageText, ` · NDVI ${ndvi} · Radar ${radar} dB`);
  timeline.setAttribute("aria-valuetext", `${dateLabel}, ${stage.label}, NDVI ${ndvi}, radar minus ${Math.abs(reading.radar).toFixed(1)} decibels`);
}

timeline.max = lastOffset;
timeline.value = floodStart;
timeline.addEventListener("input", updateEvidence);
timeline.disabled = false;
window.addEventListener("resize", updateEvidence);
document.fonts.ready.then(() => {
  lastStage = undefined;
  updateEvidence();
});
updateEvidence();
