import {productsList, OrderStatus, StockStatus} from "./db.js";

const orderedList = document.getElementById("orderedList");
const lowList = document.getElementById("lowList");
const criticalList = document.getElementById("criticalList");

function renderProducts(products) {
    const pendingProducts = products.filter(
        product => product.OrderStatus === OrderStatus.PENDING);
    const deliveredProducts = products.filter(
        product => product.OrderStatus === OrderStatus.DELIVERED);

    renderList(orderedList, pendingProducts);

    const yellowProducts = deliveredProducts.filter(
        product => product.StockStatus === StockStatus.YELLOW);
    const redProducts = deliveredProducts.filter(
        product => product.StockStatus === StockStatus.RED);

    renderList(lowList, yellowProducts);
    renderList(criticalList, redProducts);
}

function renderList(list, products) {
    for (const product of products) {
        list.appendChild(createProductListItem(product));
    }
}

function createProductListItem(product) {
    const item = document.createElement("li");
    item.textContent = product.Name;

    return item;
}

renderProducts(productsList);
