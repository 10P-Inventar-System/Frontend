const API_URL = "http://localhost:8080/product";


export async function getProducts() {

    const response = await fetch(`${API_URL}/all`);

    if (!response.ok) {
        throw new Error(`Could not fetch products (${response.status})`);
    }

    return response.json();
}

export async function saveProduct(product) {

    const response = await fetch(`${API_URL}/update`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(product)
    });

    if (!response.ok) {
        throw new Error(`Could not save product (${response.status})`);
    }

    return response.json();
}

export async function receiveProduct(name) {
    const response = await fetch(
        `${API_URL}/receive/${encodeURIComponent(name)}`,
        {
            method: "POST"
        }
    );

    if (!response.ok) {
        throw new Error(`Could not receive product (${response.status})`);
    }
    return response.json();
}
