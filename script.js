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
img {
  max-width: 100%;
  height: auto;
}

input,
select,
textarea,
button {
  font: inherit;
  padding: 8px;
  margin: 5px 0 12px;
  max-width: 100%;
}

button {
  background-color: #7b3f32;
  color: white;
  border: none;
  padding: 10px 16px;
  cursor: pointer;
}

a:focus,
button:focus,
input:focus,
select:focus,
textarea:focus {
  outline: 3px solid #d17b45;
  outline-offset: 3px;
}

@media (max-width: 600px) {
  nav ul {
    flex-direction: column;
    align-items: center;
    gap: 10px;
  }

  main {
    padding: 15px;
  }

  header {
    padding: 20px 10px;
  }
}
