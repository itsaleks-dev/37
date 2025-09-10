function sumArray(numbers: number[]): number {
    return numbers.reduce((acc, curr) => acc + curr, 0);
}

type User = {
    name: string;
    age: number;
    isActive: boolean;
}

function createUser(name: string, age: number, isActive: boolean = true): User {
    return { name, age, isActive };
}

enum OrderStatus {
    Pending = "Pemding",
    Shipped = "Shipped",
    Delivered = "Delivered",
    Cancelled = "Cancelled",
}

function getOrderStatus(status: OrderStatus): string {
    switch (status) {
        case OrderStatus.Pending:
            return "Замовлення очікує на обробку";
        case OrderStatus.Shipped:
            return "Замовлення було відправлено";
        case OrderStatus.Delivered:
            return "Замовлення доставлено";
        case OrderStatus.Cancelled:
            return "Замовлення скасовано";
        default:
            throw new Error("Невідомий статус замовлення");
    }
}

export { sumArray, createUser, OrderStatus, getOrderStatus };