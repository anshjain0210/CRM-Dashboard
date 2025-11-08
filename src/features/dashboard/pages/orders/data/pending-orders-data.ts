// pending-orders-data.ts
import { mockOrders } from "@/features/dashboard/pages/orders/data/mock-orders";

export const pendingOrders = mockOrders.filter(order => order.status === "pending");
