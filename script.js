const productFilter = document.getElementById("product-filter");
const filterResult = document.getElementById("filter-result");

if (productFilter && filterResult) {
  productFilter.addEventListener("change", function () {
    const selectedProduct = productFilter.value;
    const products = document.querySelectorAll("#main-content li");
    let visibleCount = 0;

    products.forEach(function (product) {
      const matches =
        selectedProduct === "all" ||
        product.textContent.toLowerCase().includes(
          selectedProduct.replace("-", " ")
        );

      product.hidden = !matches;

      if (matches) {
        visibleCount++;
      }
    });

    filterResult.textContent =
      "Showing " + visibleCount + " product(s).";
  });
const productFilter = document.getElementById("product-filter");
const filterResult = document.getElementById("filter-result");
const productItems = document.querySelectorAll("#product-list li");

if (productFilter && filterResult && productItems.length > 0) {
  productFilter.addEventListener("change", function () {
    const selected = productFilter.value;
    let visibleCount = 0;

    productItems.forEach(function (item) {
      const matches =
        selected === "all" || item.dataset.category === selected;

      item.hidden = !matches;

      if (matches) {
        visibleCount++;
      }
    });

    filterResult.textContent =
      "Showing " + visibleCount + " product(s).";
  });
}

const orderProduct = document.getElementById("order-product");
const orderQuantity = document.getElementById("order-quantity");
const calculateOrder = document.getElementById("calculate-order");
const orderResult = document.getElementById("order-result");

if (orderProduct && orderQuantity && calculateOrder && orderResult) {
  calculateOrder.addEventListener("click", function () {
    const price = Number(orderProduct.value);
    const quantity = Number(orderQuantity.value);

    if (!Number.isInteger(quantity) || quantity < 1 || quantity > 100) {
      orderResult.textContent = "Please enter a quantity between 1 and 100.";
      return;
    }

    const total = price * quantity;
    orderResult.textContent = "Estimated total: $" + total.toFixed(2);
  });
}
