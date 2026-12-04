const API_URL = "/api/products";

const productTable = document.getElementById("productTable");
const errorMessage = document.getElementById("errorMessage");

async function loadProducts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Kunne ikke hente varer");
        }

        const products = await response.json();

        displayProducts(products);

    } catch (error) {
        productTable.innerHTML = "";
        errorMessage.textContent = "Der opstod en fejl ved hentning af varer.";
        console.error(error);
    }
}

function displayProducts(products) {
    productTable.innerHTML = "";

    if (products.length === 0) {
        const row = document.createElement("tr");
        const cell = document.createElement("td");

        cell.colSpan = 3;
        cell.textContent = "Der er ingen varer i inventaret.";

        row.appendChild(cell);
        productTable.appendChild(row);
        return;
    }

    products.forEach(product => {
        const row = document.createElement("tr");

        const nameCell = document.createElement("td");
        nameCell.textContent = product.name;

        const descriptionCell = document.createElement("td");
        descriptionCell.textContent = product.description;

        const quantityCell = document.createElement("td");
        quantityCell.textContent = product.quantity;

        row.appendChild(nameCell);
        row.appendChild(descriptionCell);
        row.appendChild(quantityCell);

        productTable.appendChild(row);
    });
}

loadProducts();