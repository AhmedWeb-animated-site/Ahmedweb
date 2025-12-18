// Toggle monthly/yearly
const toggle = document.getElementById("billingToggle");
const prices = document.querySelectorAll(".price");

toggle.addEventListener("change", () => {
  prices.forEach(price => {
    const monthly = price.dataset.monthly;
    const yearly = price.dataset.yearly;
    if (toggle.checked) {
      price.innerText = `$${yearly}`;
    } else {
      price.innerText = `$${monthly}`;
    }
  });
});
