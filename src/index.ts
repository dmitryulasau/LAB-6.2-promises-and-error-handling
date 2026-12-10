import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator.js";


fetchProductCatalog()
  .then((products) => {
    console.log("Products: ", products);

    return Promise.all(
      products.map((product) =>
        fetchProductReviews(product.id).then((reviews) => {
          console.log("Reviews: ", reviews);
        }),
      ),
    );
  })
  .then(() => fetchSalesReport())
  .then((report) => {
    console.log(report);
  })
  .catch((error) => console.error("Error: ", error))
  .finally(() => {
    console.log("All API calls have been attempted");
  });

