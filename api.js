import { productsList } from "./db.js";

const API_URL = "/api/products";
const USE_FAKE_DATA = true;

/** Returns every product. */
export async function getProducts() {
    if (USE_FAKE_DATA) return productsList;

    const response = await fetch(`${API_URL}/all`);

    if (!response.ok) {
        throw new Error(`Could not fetch products (${response.status})`);
    }

    return response.json();
}

/** Saves the product and returns it. */
export async function saveProduct(product) {
    if (USE_FAKE_DATA) return product;

    const response = await fetch(`${API_URL}/update`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error(`Could not save ${product.name} (${response.status})`);
    }

    return response.json();
}
