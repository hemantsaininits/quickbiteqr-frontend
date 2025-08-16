// app/dashboard/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";

export default function DashboardPage() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const navigationItems = [
    { name: "Dashboard", href: "#" },
    { name: "Menu", href: "#" },
    { name: "Orders", href: "#" },
    { name: "QR Codes", href: "#" },
    { name: "Settings", href: "#" },
    { name: "Logout", href: "#" },
  ];

  const dashboardCards = [
    { title: "Add Menu Item", href: "#" },
    { title: "View Orders", href: "#" },
    { title: "Generate QR Code", href: "#" },
  ];

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-20 bg-black bg-opacity-50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-30 w-64 transform bg-gray-800 text-white transition-all duration-300 ease-in-out ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        } md:relative md:translate-x-0`}
      >
        <div className="flex h-full flex-col">
          <div className="p-4 text-center">
            <h2 className="text-xl font-semibold">QuickBiteQR</h2>
          </div>
          <nav className="flex-1 px-2 py-4">
            <ul className="space-y-1">
              {navigationItems.map((item) => (
                <li key={item.name}>
                  <Link
                    href={item.href}
                    className="block rounded-md px-4 py-2 text-sm font-medium hover:bg-gray-700"
                    onClick={() => setSidebarOpen(false)}
                  >
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top navigation */}
        <header className="flex items-center justify-between border-b bg-white p-4">
          <div className="flex items-center">
            <button
              type="button"
              className="rounded-md p-1 text-gray-500 hover:bg-gray-100 focus:outline-none md:hidden"
              onClick={() => setSidebarOpen(true)}
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            </button>
            <h1 className="ml-2 text-lg font-semibold">My Restaurant</h1>
          </div>
          <div className="flex items-center">
            <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gray-300">
              <span className="font-medium text-gray-700">R</span>
            </div>
          </div>
        </header>

        {/* Main content area */}
        <main className="flex-1 overflow-y-auto p-4 md:p-6">
          <div className="mx-auto max-w-4xl">
            <h1 className="mb-6 text-2xl font-bold text-gray-800 md:text-3xl">
              Welcome to your Restaurant Dashboard
            </h1>
            
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              {dashboardCards.map((card) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group rounded-lg border border-gray-200 bg-white p-6 shadow-sm transition-all duration-200 hover:shadow-md"
                >
                  <div className="flex flex-col items-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-100 group-hover:bg-blue-200">
                      <svg
                        className="h-6 w-6 text-blue-600"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                        />
                      </svg>
                    </div>
                    <h3 className="text-center text-lg font-medium text-gray-800 group-hover:text-blue-600">
                      {card.title}
                    </h3>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}