import { fetchProductCatalog, fetchProductReviews, fetchSalesReport } from "./apiSimulator.js";
import { NetworkError, DataError } from "./apiSimulator.js";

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
  .catch((error) => {
    if (error instanceof NetworkError) {
      console.error("Network Error: ", error.message);
    } else if (error instanceof DataError) {
      console.error("Data Error: ", error.message);
    } else {
      console.error("Something went wrong: ", error);
    }
  })
  .finally(() => {
    console.log("All API calls have been attempted");
  });
