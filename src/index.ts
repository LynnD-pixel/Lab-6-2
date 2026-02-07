import { fetchProductCatalog, fetchProductReviews, fetchSalesReport, NetworkError, DataError, Product } from "./apiSimulator.js";

console.log("Starting application...");

//Fetch product catalog
fetchProductCatalog()
    .then((products: Product[]) => {
        console.log("Product Catalog:");
        products.forEach(p =>
            console.log(`- ${p.name}: $${p.price.toFixed(2)}`)
        );
        
        //Fetch reviews for each product
        const reviewPromises = products.map(product =>
            fetchProductReviews(product.id)
                .then(reviews => {
                    console.log(`Reviews for ${product.name}:`);
                    reviews.forEach(r =>
                        console.log(`${r.rating} - ${r.comment}`)
                    );
                })
            );
        return Promise.all(reviewPromises);
    })
    .then(() => {
        console.log("Fetching sales report...");
        return fetchSalesReport();
    })
    .then(report => {
        console.log("Sales Report:");
        console.log(report);
    })
    .catch(error => {
        if (error instanceof NetworkError) {
            console.error("[Network Error]", error.message);
        } else if (error instanceof DataError) {
            console.error("[Data Error]", error.message);
        } else {
            console.error("[Unknown Error]", error);
        }
    }) 
    .finally(() => {
        console.log("All API calls have been attempted.");
    });


