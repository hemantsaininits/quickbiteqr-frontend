// app/tables/page.tsx
"use client";

import { Button } from "@/components/ui/button";
import { Info, Utensils } from "lucide-react";

type TableStatus = "Empty" | "Occupied" | "Reserved";

type RestaurantTable = {
  id: number;
  number: string;
  status: TableStatus;
  orderId?: string;
};

export default function TablesPage() {
  const tables: RestaurantTable[] = [
    { id: 1, number: "Table 1", status: "Empty" },
    { id: 2, number: "Table 2", status: "Occupied", orderId: "#102" },
    { id: 3, number: "Table 3", status: "Reserved" },
    { id: 4, number: "Table 4", status: "Occupied", orderId: "#105" },
    { id: 5, number: "Table 5", status: "Empty" },
    { id: 6, number: "Table 6", status: "Reserved" },
  ];

  const getStatusColor = (status: TableStatus) => {
    switch (status) {
      case "Empty":
        return "bg-green-100 text-green-800";
      case "Occupied":
        return "bg-yellow-100 text-yellow-800";
      case "Reserved":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getStatusIcon = (status: TableStatus) => {
    switch (status) {
      case "Empty":
        return <Utensils className="h-5 w-5" />;
      case "Occupied":
        return <Utensils className="h-5 w-5" />;
      case "Reserved":
        return <Info className="h-5 w-5" />;
      default:
        return <Utensils className="h-5 w-5" />;
    }
  };

  return (
    <div className="container mx-auto px-4 py-6">
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Tables</h1>
      </div>

      {/* Tables Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {tables.map((table) => (
          <div
            key={table.id}
            className="border border-gray-200 rounded-xl bg-white shadow-sm hover:shadow-md transition-shadow"
          >
            {/* Table Header */}
            <div className="p-4 border-b border-gray-100">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-xl text-gray-900">{table.number}</h3>
                <div
                  className={`flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(
                    table.status
                  )}`}
                >
                  {getStatusIcon(table.status)}
                  {table.status}
                </div>
              </div>
            </div>

            {/* Table Details */}
            <div className="p-4">
              {table.status === "Occupied" && table.orderId && (
                <div className="mb-4">
                  <p className="text-sm text-gray-500 mb-1">Current Order</p>
                  <p className="font-medium">{table.orderId}</p>
                </div>
              )}

              <div className="flex justify-between items-center">
                <div>
                  {table.status === "Reserved" && (
                    <p className="text-sm text-gray-500">Reservation active</p>
                  )}
                  {table.status === "Empty" && (
                    <p className="text-sm text-gray-500">Available</p>
                  )}
                </div>
                
                <Button
                  variant={table.status === "Occupied" ? "default" : "outline"}
                  disabled={table.status !== "Occupied"}
                >
                  View Order
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {tables.length === 0 && (
        <div className="text-center py-12">
          <div className="mx-auto bg-gray-100 rounded-full p-4 w-16 h-16 flex items-center justify-center mb-4">
            <Utensils className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-1">No tables configured</h3>
          <p className="text-gray-500 max-w-md mx-auto">
            Add tables to start managing your restaurant seating
          </p>
        </div>
      )}
    </div>
  );
}