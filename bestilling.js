import {productsList, StockStatus} from "./db.js";

const inventorySelector = document.querySelector("#inventory");

function renderProducts(products) {
    for (const [key, value] of Object.entries(StockStatus)) {
        if (value === StockStatus.GREEN) continue;

        const container = createContainer(key, value);
        const productsForStatus = products.filter(
            product => product.StockStatus === value);

        container.appendChild(createProductList(productsForStatus));
        inventorySelector.appendChild(container);
    }
}

function createContainer(color, msg) {
    const div = document.createElement("div");
    div.className = color;
    div.id = color;

    const heading = document.createElement("h2");
    heading.textContent = msg;
    div.appendChild(heading);

    return div;
}

function createProductList(products) {
    const orderedList = document.createElement("ol");

    for (const product of products) {
        orderedList.appendChild(createProductListItem(product));
    }

    return orderedList;
}

function createProductListItem(product) {
    const item = document.createElement("li");

    item.textContent = `
        Name: ${product.Name}
        Order Status: ${product.OrderStatus}
        Stock Status: ${product.StockStatus}
    `;

    return item;
}

renderProducts(productsList);