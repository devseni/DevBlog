"use client";

import { Menu } from "lucide-react";
import React, { useState } from "react";
import { DashboardSidebar } from "./components/DashboardSidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="flex min-h-[calc(100vh-3.5rem)]">
      {/* Mobile menu button - only visible on mobile */}
      <button
        className="lg:hidden fixed top-16 right-4 z-50 p-2 rounded-lg bg-background border shadow"
        onClick={() => setSidebarOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={sidebarOpen}
      >
        <Menu className="h-6 w-6" />
      </button>

      {/* Responsive Sidebar */}
      <DashboardSidebar
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Main content */}
      <div className="flex-1 max-w-full lg:pl-0">{children}</div>
    </div>
  );
}
