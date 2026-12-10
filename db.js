export { productsList }

export const StockStatus = {
    GREEN: "All good",
    YELLOW: "Check stock",
    RED: "Critical",
};

export const OrderStatus = {
    PENDING: "PENDING",
    DELIVERED: "DELIVERED",
};

class Product {
    constructor(name, orderStatus, stockStatus) {
        this.name = name;
        this.orderStatus = orderStatus;
        this.stockStatus = stockStatus;
    }
}

const productsList = [
    new Product("Sødmælk", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Havremælk", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Espresso bønner", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Filter bønner", OrderStatus.DELIVERED, StockStatus.YELLOW),
    new Product("Vanilje sirup", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Karamel sirup", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Lille kopper", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Mellem kopper", OrderStatus.DELIVERED, StockStatus.YELLOW),
    new Product("Store kopper", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Plastik kopper", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Rørsukker", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Rørpinde", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Sugerør", OrderStatus.DELIVERED, StockStatus.GREEN),
];
