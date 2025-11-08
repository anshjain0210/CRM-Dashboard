// app/dashboard/orders/pending/page.tsx

"use client";

import { pendingOrders } from "@/features/dashboard/pages/orders/data/pending-orders-data";

export default function PendingOrdersPage() {
  return (
    <div className="p-6">
      <h2 className="text-xl font-semibold mb-4">Pending Orders</h2>
      <table className="w-full border-collapse border border-gray-300 text-left">
        <thead className="bg-gray-100">
          <tr>
            <th className="border p-2">Order #</th>
            <th className="border p-2">Customer</th>
            <th className="border p-2">Amount</th>
            <th className="border p-2">Items</th>
            <th className="border p-2">Date</th>
          </tr>
        </thead>
        <tbody>
          {pendingOrders.length > 0 ? (
            pendingOrders.map(order => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="border p-2">{order.orderNumber}</td>
                <td className="border p-2">{order.customerName}</td>
                <td className="border p-2">${order.amount}</td>
                <td className="border p-2">{order.items}</td>
                <td className="border p-2">
                  {new Date(order.date).toLocaleDateString()}
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td className="border p-2 text-center" colSpan={5}>
                No pending orders found.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
