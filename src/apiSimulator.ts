export interface Product {
    id: number;
    name: string;
    price: number;
}

export interface Review {
    productId: number;
    rating: number;
    comment: string;
}

export interface SalesReport {
    totalSales: number;
    unitsSold: number;
    averagePrice: number;
}
//Custom Errors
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

//Fetch Product catalog
export const fetchProductCatalog = (): Promise<Product[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
            resolve([
                { id: 1, name: "Laptop", price: 1200 },
                { id: 2, name: "Headphones", price: 200 },
                { id: 3, name: "Mouse", price: 50 },
            ]);
            } else {
                reject(new NetworkError("Failed to fetch product catalog"));
            }
        }, 1000);
    });
};
//Fetch reviews for a product
export const fetchProductReviews = (productId: number): Promise<Review[]> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.75) {
                resolve([
                    { productId, rating: 5, comment: "Great product!" },
                    { productId, rating: 4, comment: "Works well." },
                ]);
            } else { 
                reject(new DataError(`Failed to fetch reviews for product ID ${productId}`));
            }
        }, 1500);
    });
};

//Fetch sales report
export const fetchSalesReport = (): Promise<SalesReport> => {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.8) {
                resolve({
                    totalSales: 50000,
                    unitsSold: 300,
                    averagePrice: 166.67
                });
            } else {
                reject(new NetworkError("Failed to fetch sales report"));
            }
        }, 1000);
    });
};
