type OrderItem = {
  productName: string;
  price: number;
  quantity: number;
};

type OrderStatus = "pending" | "paid" | "cancelled";

type Order = {
  id: number;
  items: OrderItem[];
  status: OrderStatus;
};

const order: Order = {
  id: 1,
  status: "pending",
  items: [
    { productName: "mouse", price: 1000, quantity: 3 },
    { productName: "pc", price: 300000, quantity: 1 },
  ],
};

function calculateTotal(order: Order): number {
  return order.items.reduce((total, item) => {
    return total + item.price * item.quantity;
  }, 0);
}

function getOrderStatusMessage(status: OrderStatus): string {
  if (status === "pending") return "Order is waiting for payment";
  if (status === "paid") return "Order is paid";

  return "Order is cancelled";
}

const totalPrice = calculateTotal(order);
const statusMessage = getOrderStatusMessage(order.status);

console.log(totalPrice);
console.log(statusMessage);
