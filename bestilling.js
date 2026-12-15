import {getProducts, saveProduct, setupCalculateButton} from "./api.js";
import {OrderStatus, StockStatus} from "./statuses.js";

const orderedList = document.getElementById("orderedList");
const lowList = document.getElementById("lowList");
const criticalList = document.getElementById("criticalList");

function renderProducts(products) {
    const delivered = products.filter(product =>
        product.orderStatus === OrderStatus.DELIVERED);

    renderList(orderedList, products.filter(product =>
        product.orderStatus === OrderStatus.PENDING));

    renderList(lowList, delivered.filter(product =>
        product.stockStatus === StockStatus.YELLOW));

    renderList(criticalList, delivered.filter(product =>
        product.stockStatus === StockStatus.RED));
}

async function refreshProducts() {
    renderProducts(await getProducts());
}

function renderList(list, items) {
    list.replaceChildren(...items.map(createProductListItem));
}

function createProductListItem(product) {
    const item = document.createElement("li");

    const name = document.createElement("span");
    name.className = "product-name";
    name.textContent = product.name;

    const actions = document.createElement("div");
    actions.className = "product-actions";

    if (product.orderStatus === OrderStatus.DELIVERED) {
        const statusControl = document.createElement("div");
        statusControl.className = "status-control";

        statusControl.append(
            createStatusButton(product, "yellow", StockStatus.YELLOW),
            createStatusButton(product, "red", StockStatus.RED)
        );

        actions.append(
            statusControl,
            createOrderButton(product, OrderStatus.PENDING, "Bestil")
        );
    } else {
        actions.append(
            createOrderButton(product, OrderStatus.DELIVERED, "Fortryd")
        );
    }

    item.append(name, actions);

    return item;
}

function createStatusButton(product, color, status) {
    const button = document.createElement("button");
    button.className = "status-dot " + color;
    button.type = "button";
    button.title = status;
    button.setAttribute("aria-label", status);
    button.classList.toggle("selected", product.stockStatus === status);

    button.addEventListener("click", async () => {
        product.stockStatus = status;
        await saveProduct(product);
        await refreshProducts();
    });

    return button;
}

function createOrderButton(product, orderStatus, label) {
    const button = document.createElement("button");
    button.className = "order-button";
    button.type = "button";
    button.textContent = label;

    button.addEventListener("click", async () => {
        product.orderStatus = orderStatus;
        await saveProduct(product);
        await refreshProducts();
    });

    return button;
}

refreshProducts();

setupCalculateButton(refreshProducts);
