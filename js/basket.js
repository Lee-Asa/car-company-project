// Site-wide basket, persisted in localStorage so every page shares it.
const basket = JSON.parse(localStorage.getItem("basket") || "{}");
const $ = id => document.getElementById(id);
const render = () => {
  const items = Object.entries(basket);
  if ($("count")) $("count").textContent = items.reduce((n, [, i]) => n + i.qty, 0);
  const total = items.reduce((n, [, i]) => n + i.qty * i.price, 0);
  if ($("total")) $("total").textContent = total;
  if ($("basketLines")) {
    $("basketLines").innerHTML = items.length ? items.map(([name, i]) => `
      <tr><td>${name}</td><td>${i.qty}</td><td>£${i.price}</td><td>£${i.qty * i.price}</td></tr>`).join("")
      : '<tr><td colspan="4">Your basket is empty</td></tr>';
    $("basketTotal").textContent = total;
  }
};
document.addEventListener("click", e => {
  const b = e.target.closest(".add");
  if (!b) return;
  const qty = Number(b.parentElement.querySelector(".qty")?.value ?? 1);
  const item = basket[b.dataset.name] ??= { price: Number(b.dataset.price), qty: 0 };
  item.qty += qty;
  localStorage.setItem("basket", JSON.stringify(basket));
  render();
  $("message").textContent = `${qty} x ${b.dataset.name} added to basket`;
  $("popup").showModal();
});
$("closePopup")?.addEventListener("click", () => $("popup").close());
$("menuButton")?.addEventListener("click", () => $("mobileMenu").classList.toggle("hidden"));
render();
