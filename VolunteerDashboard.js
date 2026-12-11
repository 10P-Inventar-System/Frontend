import {OrderStatus, productsList, StockStatus} from "./db.js";

const API_URL = "/api/products";

const categoryContainer = document.getElementById("categoryContainer");

const categories = {
    "Bønner": [
        "espresso bønner",
        "filter bønner"
    ],

    "Mejeriprodukter": [
        "sødmælk",
        "havremælk",
    ],

    "Sirupper": [
        "vanilje sirup",
        "karamel sirup"
    ],

    "Emballage": [
        "små kopper",
        "mellem kopper",
        "store kopper",
        "plastik kopper",
        "store åg",
        "mellem låg",
        "plastik låg"],

    "Tørvarer": [
        "rørsukker",
        "røre pinde",
        "sugerør"]

};

function updateStockCounts(products) {

    const goodCount = products.filter(product =>
        product.stockStatus === StockStatus.GREEN
    ).length;

    const lowCount = products.filter(product =>
        product.stockStatus === StockStatus.YELLOW
    ).length;

    const criticalCount = products.filter(product =>
        product.stockStatus === StockStatus.RED
    ).length;

    document.getElementById("goodCount").textContent = goodCount;
    document.getElementById("lowCount").textContent = lowCount;
    document.getElementById("criticalCount").textContent = criticalCount;
}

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

            if (product.orderStatus === OrderStatus.PENDING) {
                const receivedButton = document.createElement("button");
                receivedButton.className = "guide-button";
                receivedButton.type = "button";
                receivedButton.textContent = "Modtaget";

                receivedButton.addEventListener("click", () => {
                    product.orderStatus = OrderStatus.DELIVERED;
                    displayCategories(products);
                });

                row.append(name, receivedButton);
                card.appendChild(row);
                return;
            }

            const statusControl = document.createElement("div");
            statusControl.className = "status-control";

            const statusOptions = [
                { value: StockStatus.GREEN, color: "green" },
                { value: StockStatus.YELLOW, color: "yellow" },
                { value: StockStatus.RED, color: "red" }
            ];

            statusOptions.forEach(status => {
                const button = document.createElement("button");
                button.className = "status-dot " + status.color;
                button.type = "button";
                button.setAttribute("aria-label", status.color);

                if (product.stockStatus === status.value) {
                    button.classList.add("selected");
                }

                button.addEventListener("click", () => {
                    product.stockStatus = status.value;

                    statusControl.querySelectorAll(".status-dot")
                        .forEach(dot => dot.classList.remove("selected"));

                    button.classList.add("selected");

                    updateStockCounts(products);
                });

                statusControl.appendChild(button);
            });

            row.appendChild(name);
            row.appendChild(statusControl);
            card.appendChild(row);
        });

        categoryContainer.appendChild(card);
    });
}

displayCategories(productsList);
updateStockCounts(productsList);
