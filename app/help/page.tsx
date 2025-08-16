// app/help/page.tsx
"use client";

import { useState } from "react";
import { Search, ChevronDown, ChevronUp, MessageSquare, Mail, Phone, Book, Shield, FileText } from "lucide-react";

export default function HelpPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState("");

  const faqs = [
    {
      question: "How do I add new menu items?",
      answer: "Go to the Menu page and click 'Add New Item'. Fill in the item details including name, category, price, and status. Click 'Save Item' when done."
    },
    {
      question: "How can I generate a QR code for my restaurant?",
      answer: "Navigate to the QR Codes section in the dashboard. Click 'Generate QR Code', select the table number, and download the generated QR code."
    },
    {
      question: "How do I update an order status?",
      answer: "Go to the Orders page, find the order you want to update, and click the 'Update Status' button. Select the new status from the options."
    },
    {
      question: "Can I change my restaurant's information?",
      answer: "Yes, go to Settings > Profile. You can update your restaurant name, contact information, and upload a new logo."
    },
    {
      question: "How do I reset my password?",
      answer: "Go to Settings > Security. Enter your current password and your new password twice. Click 'Save Changes' to update your password."
    }
  ];

  const toggleAccordion = (index: number) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Page Header */}
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-800 mb-3">Help & Support</h1>
          <p className="text-gray-600">Find answers to common questions or contact our support team</p>
        </div>

        {/* Search Bar */}
        <div className="mb-10">
          <div className="relative">
            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
              <Search className="text-gray-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search help articles..."
              className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* FAQ Section */}
          <div className="lg:col-span-2">
            <h2 className="text-xl font-semibold text-gray-800 mb-6">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div key={index} className="border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => toggleAccordion(index)}
                    className="flex justify-between items-center w-full p-4 text-left bg-white hover:bg-gray-50"
                  >
                    <span className="font-medium text-gray-800">{faq.question}</span>
                    {activeIndex === index ? (
                      <ChevronUp className="text-gray-500" />
                    ) : (
                      <ChevronDown className="text-gray-500" />
                    )}
                  </button>
                  
                  {activeIndex === index && (
                    <div className="p-4 bg-gray-50 border-t border-gray-200 text-gray-600">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Quick Links */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Quick Links</h2>
              <div className="space-y-3">
                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-blue-600 p-2 rounded-md hover:bg-blue-50 transition-colors">
                  <Book className="text-blue-500" size={18} />
                  <span>User Guide</span>
                </a>
                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-blue-600 p-2 rounded-md hover:bg-blue-50 transition-colors">
                  <Shield className="text-blue-500" size={18} />
                  <span>Privacy Policy</span>
                </a>
                <a href="#" className="flex items-center gap-3 text-gray-700 hover:text-blue-600 p-2 rounded-md hover:bg-blue-50 transition-colors">
                  <FileText className="text-blue-500" size={18} />
                  <span>Terms & Conditions</span>
                </a>
              </div>
            </div>

            {/* Contact Support */}
            <div className="bg-white border border-gray-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-gray-800 mb-4">Contact Support</h2>
              <p className="text-gray-600 mb-5">Our team is ready to help you with any questions or issues.</p>
              
              <div className="space-y-4">
                <a 
                  href="mailto:support@quickbiteqr.com" 
                  className="flex items-center gap-3 text-gray-700 hover:text-blue-600 p-3 rounded-md hover:bg-blue-50 transition-colors"
                >
                  <Mail className="text-blue-500" size={18} />
                  <div>
                    <p className="text-sm text-gray-500">Email us at</p>
                    <p>support@quickbiteqr.com</p>
                  </div>
                </a>
                
                <button className="flex items-center gap-3 w-full text-gray-700 hover:text-blue-600 p-3 rounded-md hover:bg-blue-50 transition-colors">
                  <MessageSquare className="text-blue-500" size={18} />
                  <div>
                    <p className="text-sm text-gray-500">Chat with us</p>
                    <p>Live Chat Support</p>
                  </div>
                </button>
                
                <div className="flex items-center gap-3 p-3">
                  <Phone className="text-blue-500" size={18} />
                  <div>
                    <p className="text-sm text-gray-500">Call us</p>
                    <p>+91 98765 43210</p>
                  </div>
                </div>
              </div>
              
              <div className="mt-6 p-4 bg-blue-50 rounded-lg">
                <p className="text-sm text-blue-800">
                  <span className="font-medium">Hours:</span> Monday - Friday, 9 AM - 6 PM
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}