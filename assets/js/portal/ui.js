import { person, tags } from "./data.js";

let language = "en";
export const setLanguage = (next) => { language = next; };
export const currentLanguage = () => language;
export const t = (en, bn) => language === "bn" ? bn : en;
export const local = (pair) => t(...pair);
export const title = (en, bn) => ({ en, bn });
export const numberText = (value) => currentLanguage() === "bn" && /^[−-]?\d+(?:\.\d+)?(?:%| dB)?$/.test(String(value))
  ? String(value).replace(/[0-9]/g, (digit) => "০১২৩৪৫৬৭৮৯"[digit])
  : value;

export function escape(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[char]);
}

export const path = (route) => `#/${route}`;
export const link = (route, label, classes = "") =>
  `<a class="${classes}" href="${path(route)}">${escape(label)}</a>`;
export const button = (label, action, value = "", classes = "") =>
  `<button type="button" class="button ${classes}" data-action="${action}" data-value="${escape(value)}">${escape(label)}</button>`;
export const next = (route, en, bn, secondary = false) =>
  link(route, t(en, bn), secondary ? "button button--secondary" : "button");
export const card = (label, body, extra = "") =>
  `<section class="card portal-card ${extra}"><h2>${escape(label)}</h2>${body}</section>`;
export const p = (en, bn) => `<p>${escape(t(en, bn))}</p>`;
export const actions = (...items) => `<div class="button-group portal-actions">${items.join("")}</div>`;
export const status = (name) => {
  const [en, bn, tone] = tags[name];
  return `<span class="badge badge--${tone}">${t(en, bn)}</span>`;
};
export const stat = (label, value, tone = "") =>
  `<div class="card metric ${tone}"><span>${escape(label)}</span><strong>${escape(numberText(value))}</strong></div>`;
export const stats = (...items) => `<div class="metric-grid">${items.join("")}</div>`;
export const grid = (primary, secondary, widePrimary = false) =>
  `<div class="portal-grid${widePrimary ? " portal-grid--primary" : ""}">${primary}${secondary}</div>`;
export const facts = (rows) => `<dl class="facts">${rows.map(([label, value]) =>
  `<div><dt>${escape(label)}</dt><dd>${numberText(value)}</dd></div>`).join("")}</dl>`;
export const plotFacts = () => facts([
  [t("Plot", "প্লট"), person.plot],
  [t("Farmer", "কৃষক"), local(person.name)],
  [t("Location", "অবস্থান"), local(person.location)],
  [t("Area", "আয়তন"), local(person.size)],
  [t("Tenant share", "বর্গাচাষির অংশ"), local(person.share)],
  [t("Landowner", "জমির মালিক"), local(person.owner)],
]);
export const banner = (message, tone = "attention") =>
  `<p class="callout callout--${tone}">${escape(message)}</p>`;

export function table(label, headers, rows) {
  return `<div class="table-scroll" role="region" aria-label="${escape(label)}" tabindex="0">
    <table role="table" class="data-table${headers.length > 3 ? " data-table--stack" : ""}"><caption class="visually-hidden">${escape(label)}</caption>
      <thead role="rowgroup"><tr role="row">${headers.map((label) => `<th scope="col" role="columnheader">${escape(label)}</th>`).join("")}</tr></thead>
      <tbody role="rowgroup">${rows.map(({ cells, category = "", current = false }) =>
        `<tr role="row" data-record data-category="${category}"${current ? ' class="current-record"' : ""}>${cells.map((cell, index) =>
          `<td role="cell"><span class="cell-label" aria-hidden="true">${escape(headers[index])}</span><span class="cell-content">${numberText(cell)}</span></td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>`;
}

export function searchable(label, headers, rows, options = [], filterLabel = t("Filter by status", "অবস্থা অনুযায়ী দেখুন")) {
  return `<div data-searchable>
    <div class="filters">
      <label>${t("Search records", "রেকর্ড খুঁজুন")}<input class="form-control" type="search" data-search></label>
      ${options.length ? `<label>${escape(filterLabel)}<select class="form-control" data-filter>
        <option value="">${t("Show all", "সব দেখুন")}</option>
        ${options.map(([value, label]) => `<option value="${value}">${escape(label)}</option>`).join("")}
      </select></label>` : ""}
    </div>
    ${table(label, headers, rows)}
    <p class="empty-records" role="status" hidden>${t("No matching sample records.", "মিল আছে এমন নমুনা রেকর্ড নেই।")}</p>
  </div>`;
}

export function field(label, name, value = "", props = "") {
  return `<label class="form-field"><span>${escape(label)}</span><input class="form-control" name="${name}" value="${escape(value)}" ${props}></label>`;
}

export function select(label, name, options, selected) {
  return `<label class="form-field"><span>${escape(label)}</span><select class="form-control" name="${name}">
    ${options.map(([value, label]) => `<option value="${value}"${selected === value ? " selected" : ""}>${escape(label)}</option>`).join("")}
  </select></label>`;
}

export function check(label, name, checked, props = "") {
  return `<label class="check-control"><input type="checkbox" name="${name}" ${checked ? "checked" : ""} ${props}><span>${escape(label)}</span></label>`;
}

export const submit = (en, bn) => `<button class="button" type="submit">${t(en, bn)}</button>`;

export function panelTabs(panels) {
  return `<div class="tabbed" data-tabs>
    <div role="tablist" class="tab-list" aria-label="${t("Views", "দৃশ্য")}">
      ${panels.map(([id, label], index) => `<button type="button" id="tab-${id}" role="tab" aria-controls="panel-${id}" aria-selected="${index === 0}" tabindex="${index ? -1 : 0}">${escape(label)}</button>`).join("")}
    </div>
    ${panels.map(([id, , contents], index) => `<div id="panel-${id}" role="tabpanel" aria-labelledby="tab-${id}" tabindex="0"${index ? " hidden" : ""}>${contents}</div>`).join("")}
  </div>`;
}

export function figure(scene, caption, map = "plot") {
  const text = map === "portfolio"
    ? t("Illustrative portfolio map with outlined sample financed plots", "সীমানা চিহ্নিত নমুনা ঋণপ্রাপ্ত প্লটের মানচিত্র")
    : t("Illustrative field mosaic, parcel P-0456 highlighted", "উদাহরণ মাঠের মানচিত্র, P-0456 প্লট চিহ্নিত");
  return `<figure class="portal-map">
    <img src="./assets/maps/${map}-${scene}.webp" width="648" height="468" alt="${text}">
    <figcaption>
      <div class="map-caption-heading"><strong><span class="map-outline sample-outline"><span class="visually-hidden">${t("Yellow outline:", "হলুদ সীমানা:")}</span></span>${t("Sample plot", "নমুনা প্লট")} ${person.plot}</strong>
        <span>${escape(caption)}</span></div>
      <span class="map-tenancy">${local(person.size)} · ${local(person.share)}</span>
      ${map === "portfolio" ? portfolioMapKey(scene) : ""}
      <small class="map-credit">${t("AI-assisted illustration", "AI-সহায়তায় আঁকা")}</small>
    </figcaption>
  </figure>`;
}

function portfolioMapKey(scene) {
  return `<ul class="portfolio-map-key" aria-label="${t("Map legend", "মানচিত্রের চিহ্ন")}">
    <li><span class="map-outline" aria-hidden="true"></span>${t("Financed plot", "ঋণপ্রাপ্ত প্লট")}</li>
    ${scene === "flood" ? `<li><span class="map-outline flooded-outline" aria-hidden="true"></span>${t("Financed plot in flood area", "বন্যার এলাকায় ঋণপ্রাপ্ত প্লট")}</li>` : ""}
  </ul>`;
}

export function bars(label, rows, scale = "", percentageAxis = false) {
  const barClass = (width) => `bar-width-${Math.max(0, Math.min(100, Math.round(Number(width) / 5) * 5))}`;
  return `<figure class="demo-bars${percentageAxis ? " demo-bars--percent" : ""}"><figcaption>${escape(label)}</figcaption>
    ${scale ? `<p class="bar-scale">${escape(scale)}</p>` : ""}
    <ul>${rows.map(([name, width, value]) => `<li><span>${escape(name)}</span><span class="bar-track" aria-hidden="true"><span class="${barClass(width)}"></span></span><strong>${escape(numberText(value))}</strong></li>`).join("")}</ul>
    ${percentageAxis ? `<div class="bars-axis" aria-hidden="true"><div>${[0, 25, 50, 75, 100].map((tick) => `<span class="bar-axis-${tick}">${numberText(tick)}%</span>`).join("")}</div></div>` : ""}
  </figure>`;
}
