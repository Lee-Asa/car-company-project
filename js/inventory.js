// 1. Read the URL parameters
const params = new URLSearchParams(window.location.search);
const filters = {
  condition: params.get("condition"),
  make: params.get("make"),
  model: params.get("model"),
  body: params.get("body"),
  maxPrice: params.get("maxPrice") ? Number(params.get("maxPrice")) : null
};

// 2. Filter the data. A null/empty/"All" filter is ignored.
function isSet(value) {
  return value !== null && value !== "" && value.toLowerCase() !== "all";
}
function same(a, b) {
  return a.toLowerCase() === b.toLowerCase();
}

const matches = vehicles.filter(v => {
  if (isSet(filters.condition) && !same(v.condition, filters.condition)) return false;
  if (isSet(filters.make) && !same(v.make, filters.make)) return false;
  if (isSet(filters.model) && !same(v.model, filters.model)) return false;
  if (isSet(filters.body) && !same(v.body, filters.body)) return false;
  if (filters.maxPrice && v.price > filters.maxPrice) return false;
  return true;
});

// 3. Build a card for one vehicle
const placeholder = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180"><rect width="320" height="180" fill="#dfe5e1"/>' +
  '<path d="M60 115h200l-18-34a14 14 0 0 0-12-8h-96a14 14 0 0 0-12 8z" fill="#9fb0a8"/>' +
  '<circle cx="105" cy="118" r="14" fill="#5b6f66"/><circle cx="215" cy="118" r="14" fill="#5b6f66"/></svg>'
);

function cardHTML(v) {
  const title = `${v.year} ${v.make} ${v.model}`;
  return `
    <article class="card">
      <a href="vehicle.html?id=${v.id}">
        <img src="${v.image || placeholder}" alt="${title}" loading="lazy"
             onerror="this.onerror=null;this.src='${placeholder}'">
      </a>
      <div class="card-body">
        <span class="tag">${v.condition}</span>
        <h3>${title}</h3>
        <p class="price">$${v.price.toLocaleString()}</p>
        <p class="payment">Est. $${estimatePayment(v.price)}/mo</p>
        <p class="specs">${v.mileage.toLocaleString()} mi &middot; ${v.transmission} &middot; ${v.drivetrain}</p>
        <a class="btn" href="vehicle.html?id=${v.id}">View Details</a>
      </div>
    </article>`;
}

// 4. Render: count, active filters, then cards OR the empty state
const resultsEl = document.getElementById("results");
const countEl = document.getElementById("results-count");
const emptyEl = document.getElementById("empty-state");
const activeEl = document.getElementById("active-filters");

const active = [];
if (isSet(filters.condition)) active.push(filters.condition);
if (isSet(filters.make)) active.push(filters.make);
if (isSet(filters.model)) active.push(filters.model);
if (isSet(filters.body)) active.push(filters.body);
if (filters.maxPrice) active.push("Under $" + filters.maxPrice.toLocaleString());
activeEl.textContent = active.length ? "Filters: " + active.join(", ") : "";

if (matches.length === 0) {
  countEl.textContent = "0 vehicles found";
  emptyEl.hidden = false;
} else {
  countEl.textContent = `${matches.length} vehicle${matches.length === 1 ? "" : "s"} found`;
  resultsEl.innerHTML = matches.map(cardHTML).join("");
}

// 5. Reset Filters: reload the page with no query string = all inventory
document.getElementById("reset-btn").addEventListener("click", () => {
  window.location.href = window.location.pathname;
});
