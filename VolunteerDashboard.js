import { getProducts, saveProduct, receiveProduct, setupCalculateButton } from "./api.js";
import {OrderStatus, StockStatus} from "./statuses.js";

const categoryContainer = document.getElementById("categoryContainer");

const categories = {
    "Bønner": [
        "espressobønner",
        "filterbønner"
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
        "lille papkop",
        "mellem papkop",
        "stor papkop",
        "plastkop",
        "store låg",
        "mellem låg",
        "plastlåg"],

    "Tørvarer": [
        "rørsukker",
        "rørepinde",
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
        const products = await getProducts();

        updateStockCounts(products);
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

                receivedButton.addEventListener("click", async () => {
                    try {
                        await receiveProduct(product.name);
                        await loadDashboard();
                    } catch (error) {
                        console.error("Kunne ikke registrere modtagelse:", error);
                        alert("Kunne ikke registere modtagelse");
                    }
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

                button.addEventListener("click", async () => {
                    product.stockStatus = status.value;
                    await saveProduct(product);
                    await loadDashboard();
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

loadDashboard();

setupCalculateButton(loadDashboard);
