
const API_URL = "/api/products";

const categoryContainer = document.getElementById("categoryContainer");

const categories = {
    "Kaffe": [""],
    "Mejeriprodukter": [""],
    "Sirupper": [""],
    "Emballage": [""]
};

async function loadDashboard() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Kunne ikke hente varer");
        }

        const products = await response.json();

        displayCategories(products);

    } catch (error) {
        console.error("Fejl:", error);

        categoryContainer.textContent =
            "Kunne ikke hente varer fra serveren.";
    }
}

function displayCategories(products) {
    categoryContainer.innerHTML = "";

    Object.entries(categories).forEach(([categoryName, keywords]) => {

        const categoryProducts = products.filter(product =>
            keywords.some(keyword =>
                product.name.toLowerCase().includes(keyword)
            )
        );

        const card = document.createElement("div");
        card.className = "category-card";

        const heading = document.createElement("h2");
        heading.textContent = categoryName;

        card.appendChild(heading);

        if (categoryProducts.length === 0) {
            const emptyMessage = document.createElement("p");
            emptyMessage.textContent = "Ingen varer i kategorien.";
            emptyMessage.style.padding = "15px";

            card.appendChild(emptyMessage);
        }

        categoryProducts.forEach(product => {
            const row = document.createElement("div");
            row.className = "product-row";

            const name = document.createElement("span");
            name.className = "product-name";
            name.textContent = product.name;

            row.appendChild(name);
            card.appendChild(row);
        });

        categoryContainer.appendChild(card);
    });
}

loadDashboard();
