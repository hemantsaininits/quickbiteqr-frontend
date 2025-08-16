// app/billing/page.tsx
"use client";

import { useState } from "react";
import { Search, Printer, Download, Plus, X } from "lucide-react";

type Bill = {
  id: string;
  orderId: string;
  customerName: string;
  amount: string;
  paymentMethod: string;
  status: "Pending" | "Completed" | "Refunded";
  date: string;
  items: { name: string; price: string; quantity: number }[];
  discount: number;
  tax: number;
};

export default function BillingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedBill, setSelectedBill] = useState<Bill | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("All");
  const [paymentMethodFilter, setPaymentMethodFilter] = useState<string>("All");
  
  const bills: Bill[] = [
    {
      id: "B-1021",
      orderId: "#ORD-101",
      customerName: "Raj Sharma",
      amount: "₹419",
      paymentMethod: "UPI",
      status: "Completed",
      date: "15 Aug 2023, 12:45 PM",
      items: [
        { name: "Margherita Pizza", price: "₹299", quantity: 1 },
        { name: "Coke", price: "₹120", quantity: 1 },
      ],
      discount: 0,
      tax: 18,
    },
    {
      id: "B-1022",
      orderId: "#ORD-102",
      customerName: "Priya Patel",
      amount: "₹39",
      paymentMethod: "Cash",
      status: "Completed",
      date: "15 Aug 2023, 1:15 PM",
      items: [
        { name: "Paani Poori", price: "₹39", quantity: 1 },
      ],
      discount: 0,
      tax: 5,
    },
    {
      id: "B-1023",
      orderId: "#ORD-103",
      customerName: "Vikram Singh",
      amount: "₹120",
      paymentMethod: "Card",
      status: "Completed",
      date: "15 Aug 2023, 2:30 PM",
      items: [
        { name: "Cold Coffee", price: "₹120", quantity: 1 },
      ],
      discount: 0,
      tax: 18,
    },
    {
      id: "B-1024",
      orderId: "#ORD-104",
      customerName: "Ananya Reddy",
      amount: "₹850",
      paymentMethod: "UPI",
      status: "Pending",
      date: "16 Aug 2023, 11:20 AM",
      items: [
        { name: "Paneer Tikka", price: "₹250", quantity: 1 },
        { name: "Garlic Naan", price: "₹80", quantity: 2 },
        { name: "Butter Chicken", price: "₹320", quantity: 1 },
      ],
      discount: 50,
      tax: 70,
    },
    {
      id: "B-1025",
      orderId: "#ORD-105",
      customerName: "Arjun Kumar",
      amount: "₹1,250",
      paymentMethod: "Card",
      status: "Refunded",
      date: "16 Aug 2023, 1:45 PM",
      items: [
        { name: "Margherita Pizza", price: "₹299", quantity: 2 },
        { name: "Garlic Bread", price: "₹150", quantity: 1 },
        { name: "Coke", price: "₹120", quantity: 3 },
      ],
      discount: 100,
      tax: 112,
    },
    {
      id: "B-1026",
      orderId: "#ORD-106",
      customerName: "Meera Desai",
      amount: "₹599",
      paymentMethod: "Cash",
      status: "Completed",
      date: "16 Aug 2023, 3:15 PM",
      items: [
        { name: "Pasta Alfredo", price: "₹299", quantity: 1 },
        { name: "Garlic Bread", price: "₹150", quantity: 1 },
        { name: "Ice Tea", price: "₹150", quantity: 1 },
      ],
      discount: 0,
      tax: 54,
    },
  ];

  const filteredBills = bills.filter(bill => {
    const statusMatch = statusFilter === "All" || bill.status === statusFilter;
    const paymentMatch = paymentMethodFilter === "All" || bill.paymentMethod === paymentMethodFilter;
    return statusMatch && paymentMatch;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "Pending":
        return "bg-yellow-100 text-yellow-800";
      case "Refunded":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const calculateSubtotal = (items: { price: string; quantity: number }[]) => {
    return items.reduce((total, item) => {
      const price = parseInt(item.price.replace(/[^0-9]/g, ''));
      return total + (price * item.quantity);
    }, 0);
  };

  return (
    <div className="container mx-auto px-4 py-6">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        <h1 className="text-2xl font-bold text-gray-800">Billing & Payments</h1>
        <button
          onClick={() => {
            setIsModalOpen(true);
            setSelectedBill(null);
          }}
          className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          <Plus size={16} />
          Generate Bill
        </button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Total Revenue</h3>
          <p className="text-xl font-bold">₹2,277</p>
          <p className="text-xs text-green-600 mt-1">↑ 8% from last month</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Pending Payments</h3>
          <p className="text-xl font-bold">₹850</p>
          <p className="text-xs text-yellow-600 mt-1">1 pending bill</p>
        </div>
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
          <h3 className="text-sm font-medium text-gray-500 mb-1">Completed Payments</h3>
          <p className="text-xl font-bold">₹1,427</p>
          <p className="text-xs text-green-600 mt-1">5 completed bills</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-lg p-4 mb-6 shadow-sm border border-gray-100">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Status</label>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="All">All Status</option>
              <option value="Pending">Pending</option>
              <option value="Completed">Completed</option>
              <option value="Refunded">Refunded</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
            <select
              value={paymentMethodFilter}
              onChange={(e) => setPaymentMethodFilter(e.target.value)}
              className="w-full p-2 border border-gray-300 rounded-md text-sm"
            >
              <option value="All">All Methods</option>
              <option value="UPI">UPI</option>
              <option value="Cash">Cash</option>
              <option value="Card">Card</option>
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">From Date</label>
            <input
              type="date"
              className="w-full p-2 border border-gray-300 rounded-md text-sm"
            />
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">To Date</label>
            <input
              type="date"
              className="w-full p-2 border border-gray-300 rounded-md text-sm"
            />
          </div>
        </div>
      </div>

      {/* Bills Table - Desktop */}
      <div className="hidden md:block overflow-x-auto rounded-lg border border-gray-200">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Bill ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Order ID
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Customer
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Amount
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Payment Method
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Status
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date & Time
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {filteredBills.map((bill) => (
              <tr key={bill.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {bill.id}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {bill.orderId}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {bill.customerName}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {bill.amount}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {bill.paymentMethod}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                      bill.status
                    )}`}
                  >
                    {bill.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {bill.date}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        setIsModalOpen(true);
                        setSelectedBill(bill);
                      }}
                      className="flex items-center gap-1 bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-1 rounded-md text-xs"
                    >
                      <Printer size={12} />
                      View/Print
                    </button>
                    <button
                      className="flex items-center gap-1 bg-green-100 text-green-700 hover:bg-green-200 px-3 py-1 rounded-md text-xs"
                    >
                      <Download size={12} />
                      Download
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Bills Cards - Mobile */}
      <div className="md:hidden space-y-4">
        {filteredBills.map((bill) => (
          <div
            key={bill.id}
            className="border border-gray-200 rounded-lg p-4 bg-white shadow-sm"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-gray-900">{bill.id}</h3>
                <p className="text-sm text-gray-500">{bill.orderId}</p>
              </div>
              <span
                className={`px-2 py-1 inline-flex text-xs leading-5 font-semibold rounded-full ${getStatusColor(
                  bill.status
                )}`}
              >
                {bill.status}
              </span>
            </div>

            <div className="mt-3">
              <p className="text-sm font-medium text-gray-900">Customer</p>
              <p className="text-sm text-gray-600">{bill.customerName}</p>
            </div>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <div>
                <p className="text-sm font-medium text-gray-900">Amount</p>
                <p className="text-sm text-gray-600">{bill.amount}</p>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-900">Payment Method</p>
                <p className="text-sm text-gray-600">{bill.paymentMethod}</p>
              </div>
            </div>

            <div className="mt-3">
              <p className="text-sm font-medium text-gray-900">Date & Time</p>
              <p className="text-sm text-gray-600">{bill.date}</p>
            </div>

            <div className="mt-4 flex gap-2">
              <button
                onClick={() => {
                  setIsModalOpen(true);
                  setSelectedBill(bill);
                }}
                className="flex-1 flex items-center justify-center gap-1 bg-blue-100 text-blue-700 hover:bg-blue-200 px-3 py-2 rounded-md text-sm"
              >
                <Printer size={14} />
                View/Print
              </button>
              <button
                className="flex-1 flex items-center justify-center gap-1 bg-green-100 text-green-700 hover:bg-green-200 px-3 py-2 rounded-md text-sm"
              >
                <Download size={14} />
                Download
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Generate Bill Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">
                  {selectedBill ? "Bill Details" : "Generate New Bill"}
                </h2>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="text-gray-500 hover:text-gray-700"
                >
                  <X size={20} />
                </button>
              </div>
              
              {/* Order Selection */}
              {!selectedBill && (
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Select Order
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search orders..."
                      className="w-full px-4 py-2 pl-10 border border-gray-300 rounded-lg"
                    />
                    <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
                  </div>
                  <div className="mt-2 border border-gray-200 rounded-lg max-h-40 overflow-y-auto">
                    <div className="p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                      <div className="flex justify-between">
                        <span className="font-medium">#ORD-107</span>
                        <span>Table 3</span>
                      </div>
                      <p className="text-sm text-gray-600">2 items • ₹350</p>
                    </div>
                    <div className="p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer">
                      <div className="flex justify-between">
                        <span className="font-medium">#ORD-108</span>
                        <span>Takeaway</span>
                      </div>
                      <p className="text-sm text-gray-600">3 items • ₹520</p>
                    </div>
                    <div className="p-3 hover:bg-gray-50 cursor-pointer">
                      <div className="flex justify-between">
                        <span className="font-medium">#ORD-109</span>
                        <span>Table 8</span>
                      </div>
                      <p className="text-sm text-gray-600">1 item • ₹150</p>
                    </div>
                  </div>
                </div>
              )}
              
              {/* Bill Items */}
              <div className="border border-gray-200 rounded-lg mb-6">
                <div className="p-3 bg-gray-50 border-b border-gray-200">
                  <h3 className="font-medium">Order Items</h3>
                </div>
                
                <div className="p-3">
                  {(selectedBill?.items || [
                    { name: "Margherita Pizza", price: "₹299", quantity: 1 },
                    { name: "Garlic Bread", price: "₹150", quantity: 1 },
                    { name: "Coke", price: "₹120", quantity: 2 },
                  ]).map((item, index) => (
                    <div key={index} className="flex justify-between py-2 border-b border-gray-100 last:border-0">
                      <div>
                        <p className="font-medium">{item.name}</p>
                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                      </div>
                      <p>{item.price}</p>
                    </div>
                  ))}
                </div>
              </div>
              
              {/* Bill Summary */}
              <div className="border border-gray-200 rounded-lg mb-6">
                <div className="p-3 bg-gray-50 border-b border-gray-200">
                  <h3 className="font-medium">Bill Summary</h3>
                </div>
                
                <div className="p-3">
                  <div className="flex justify-between py-2">
                    <span>Subtotal</span>
                    <span>₹{calculateSubtotal(selectedBill?.items || [
                      { name: "Margherita Pizza", price: "₹299", quantity: 1 },
                      { name: "Garlic Bread", price: "₹150", quantity: 1 },
                      { name: "Coke", price: "₹120", quantity: 2 },
                    ])}</span>
                  </div>
                  
                  <div className="flex justify-between py-2">
                    <span>Discount</span>
                    <span className="text-green-600">-₹{selectedBill?.discount || 50}</span>
                  </div>
                  
                  <div className="flex justify-between py-2">
                    <span>Tax (18%)</span>
                    <span>₹{selectedBill?.tax || 78}</span>
                  </div>
                  
                  <div className="flex justify-between py-2 border-t border-gray-200 mt-2 pt-2 font-bold">
                    <span>Total</span>
                    <span>{selectedBill?.amount || "₹597"}</span>
                  </div>
                </div>
              </div>
              
              {/* Payment Details */}
              <div className="mb-6">
                <h3 className="font-medium mb-3">Payment Details</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
                    <select className="w-full p-2 border border-gray-300 rounded-md">
                      <option>Cash</option>
                      <option>UPI</option>
                      <option>Card</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Amount Received</label>
                    <input
                      type="text"
                      className="w-full p-2 border border-gray-300 rounded-md"
                      placeholder="₹0.00"
                    />
                  </div>
                </div>
              </div>
              
              {/* Actions */}
              <div className="flex justify-end gap-3">
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                >
                  {selectedBill ? "Print Bill" : "Generate Bill"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}