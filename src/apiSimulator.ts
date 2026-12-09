export interface Product {
  id: number;
  name: string;
  price: number;
}

export const fetchProductCatalog = (): Promise<Product[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve([
          { id: 1, name: "Laptop", price: 1200 },
          { id: 2, name: "Headphones", price: 200 },
        ]);
      } else {
        reject("Failed to fetch product catalog");
      }
    }, 1000);
  });
};

// REVIEW

export interface Review {
  productId: number;
  rating: number;
  comment: string;
}

export const fetchProductReviews = (productId: number): Promise<Review[]> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        const reviews: Review[] = [
          { productId: 1, rating: 4.5, comment: "Nice gaming Laptop" },
          { productId: 2, rating: 3, comment: "Poor sound quality" },
        ];
        resolve(reviews.filter((review) => review.productId === productId));
      } else {
        reject(`Failed to fetch reviews for product ID ${productId}`);
      }
    }, 1500);
  });
};

// SALES REPORT

fetchProductCatalog()
  .then((products) => console.log(products))
  .catch((error) => console.error(error));

fetchProductReviews(2)
  .then((reviews) => console.log(reviews))
  .catch((error) => console.error(error));
