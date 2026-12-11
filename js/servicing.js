const popup = document.getElementById("popup");
let count = 0, total = 0;
document.querySelectorAll(".add").forEach(b => b.addEventListener("click", () => {
  const qty = Number(b.parentElement.querySelector(".qty")?.value ?? 1);
  count += qty;
  total += qty * Number(b.dataset.price);
  document.getElementById("total").textContent = total;
  document.getElementById("count").textContent = count;
  document.getElementById("message").textContent = `${qty} x ${b.dataset.name} added to basket`;
  popup.showModal();
}));
document.getElementById("closePopup").addEventListener("click", () => popup.close());
document.getElementById("menuButton").addEventListener("click", () => document.getElementById("mobileMenu").classList.toggle("hidden"));
