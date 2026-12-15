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

export async function calculateStatus() {

    const response = await fetch(`${API_URL}/calculate`, {
        method: "POST"
    });

    if (!response.ok) {
        throw new Error(`Could not calculate status (${response.status})`);
    }
}

export function setupCalculateButton(refresh) {

    const button = document.getElementById("calculateButton");

    if (!button) {
        return;
    }

    button.addEventListener("click", async () => {
        button.disabled = true;

        try {
            await calculateStatus();
            await refresh();
        } catch (error) {
            console.error("Kunne ikke beregne status:", error);
            alert("Kunne ikke beregne status. Prøv igen.");
        } finally {
            button.disabled = false;
        }
    });
}
