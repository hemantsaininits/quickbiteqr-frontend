// app/orders/page.tsx
"use client";

import { useState } from "react";
import { ChevronDown, RefreshCw } from "lucide-react";

type Order = {
  id: string;
  table: string;
  items: string;
  amount: string;
  status: "Pending" | "Preparing" | "Completed";
};

export default function OrdersPage() {
  const [filter, setFilter] = useState<"All" | "Pending" | "Preparing" | "Completed">("All");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const orders: Order[] = [
    {
      id: "#101",
      table: "Table 5",
      items: "Margherita Pizza, Coke",
      amount: "₹419",
      status: "Pending",
    },
    {
      id: "#102",
      table: "Table 2",
      items: "Paani Poori",
      amount: "₹39",
      status: "Preparing",
    },
    {
      id: "#103",
      table: "Table 7",
      items: "Cold Coffee",
      amount: "₹120",
      status: "Completed",
    },
  ];

  const filteredOrders = filter === "All" 
    ? orders 
    : orders.filter(order => order.status === filter);

  const updateStatus = (id: string, newStatus: Order["status"]) => {
    // In a real app, this would update the order status in your database
    console.log(`Updating order ${id} to ${newStatus}`);
    alert(`Order ${id} status updated to ${newStatus}`);
  };

  const getStatusColor = (status: Order["status"]) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Preparing":
        return "bg-blue-100 text-blue-800";
      case "Completed":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Orders</h1>
        
        {/* Filter Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 bg-white border border-gray-300 rounded-lg py-2 px-4 text-sm font-medium text-gray-700 hover:bg-gray-50"
          >
            Filter: {filter}
            <ChevronDown size={16} />
          </button>
          
          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
              <ul className="py-1">
                {(["All", "Pending", "Preparing", "Completed"] as const).map((option) => (
                  <li key={option}>
                    <button
                      onClick={() => {
                        setFilter(option);
                        setIsDropdownOpen(false);
                      }}
                      className={`w-full text-left px-4 py-2 text-sm ${
                        filter === option
                          ? "bg-gray-100 text-gray-900"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      {option}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Orders Table - Desktop */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Table Number
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Items
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Total Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredOrders.map((order) => (
              <tr key={order.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {order.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {order.table}
                </td>
                <td className="px-6 py-4 text-sm text-gray-500 max-w-xs">
                  {order.items}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {order.amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex gap-2">
                    {order.status !== "Completed" && (
                      <button
                        onClick={() => {
                          const nextStatus = 
                            order.status === "Pending" ? "Preparing" : "Completed";
                          updateStatus(order.id, nextStatus);
                        }}
                        className="flex items-center gap-1 bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 rounded-md text-xs"
                      >
                        <RefreshCw size={12} />
                        Update
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Orders Cards - Mobile */}
      <div className="md:hidden space-y-4">
        {filteredOrders.map((order) => (
          <div
            key={order.id}
            className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-gray-900">{order.id}</h3>
                <p className="text-sm text-gray-500">{order.table}</p>
              </div>
              <span
                className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                  order.status
                )}`}
              >
                {order.status}
              </span>
            </div>

            <div className="mt-3">
              <p className="text-sm font-medium text-gray-900">Items:</p>
              <p className="text-sm text-gray-600">{order.items}</p>
            </div>

            <div className="mt-3 flex justify-between items-center">
              <p className="font-medium text-gray-900">{order.amount}</p>
              
              {order.status !== "Completed" && (
                <button
                  onClick={() => {
                    const nextStatus = 
                      order.status === "Pending" ? "Preparing" : "Completed";
                    updateStatus(order.id, nextStatus);
                  }}
                  className="flex items-center gap-1 bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 rounded-md text-xs"
                >
                  <RefreshCw size={12} />
                  Update Status
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredOrders.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-500">No orders found</div>
          <div className="mt-2 text-sm text-gray-400">
            Try changing your filter settings
          </div>
        </div>
      )}
    </div>
  );
}