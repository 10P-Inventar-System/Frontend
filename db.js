export { productsList }

export const StockStatus = {
    GREEN: "All good",
    YELLOW: "Check stock",
    RED: "Critical",
};

export const OrderStatus = {
    PENDING: "Pending",
    DELIVERED: "Delivered",
};



class Product {
    constructor(name, orderStatus, stockStatus) {
        this.Name = name;
        this.OrderStatus = orderStatus;
        this.StockStatus = stockStatus;
    }
}

const productsList = [
    new Product("Milk", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Flat white", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("C/L", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Americano", OrderStatus.PENDING, StockStatus.RED),
    new Product("Iced latte", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Iced americano", OrderStatus.DELIVERED, StockStatus.YELLOW),
    new Product("Cortado", OrderStatus.DELIVERED, StockStatus.YELLOW),
    new Product("Espresso beans", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Filter beans", OrderStatus.DELIVERED, StockStatus.YELLOW),
    new Product("Small cups", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Medium cups", OrderStatus.DELIVERED, StockStatus.YELLOW),
    new Product("Large cups", OrderStatus.DELIVERED, StockStatus.GREEN),
    new Product("Plastic cups", OrderStatus.DELIVERED, StockStatus.GREEN),
];
