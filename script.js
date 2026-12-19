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
