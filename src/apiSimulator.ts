export interface Product {
  id: number;
  name: string;
  price: number;
}

// ERRORS
export class NetworkError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "NetworkError";
  }
}

export class DataError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "DataError";
  }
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
        reject(new NetworkError("Failed to fetch product catalog"));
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
        reject(new NetworkError(`Failed to fetch reviews for product ID ${productId}`));
      }
    }, 1500);
  });
};

// SALES REPORT
export interface SalesReport {
  totalSales: number;
  unitSold: number;
  averagePrice: number;
}
export const fetchSalesReport = (): Promise<SalesReport> => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (Math.random() < 0.8) {
        resolve({ totalSales: 50000, unitSold: 100, averagePrice: 500 });
      } else {
        reject(new DataError("Missing fields in the API response"));
      }
    }, 1000);
  });
};

// fetchProductCatalog()
//   .then((products) => console.log(products))
//   .catch((error) => console.error(error));

// fetchProductReviews(2)
//   .then((reviews) => console.log(reviews))
//   .catch((error) => console.error(error));

// fetchSalesReport()
//   .then((report) => console.log(report))
//   .catch((error) => console.error(error));
