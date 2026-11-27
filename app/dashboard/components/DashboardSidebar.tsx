"use client";

import { Button } from "@/components/ui/button";
import { logout } from "@/features/auth/actions/logout";
import {
  BarChart3,
  FileText,
  LayoutDashboard,
  LogOut,
  Settings,
  X,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface DashboardSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/new", label: "New Post", icon: FileText },
  { href: "/dashboard/analytics", label: "Analytics", icon: BarChart3 },
  { href: "/dashboard/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar({ isOpen, onClose }: DashboardSidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed lg:static inset-y-0 left-0 z-50 w-64 transform bg-background border-r transition-transform duration-300 ease-in-out lg:transform-none lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-label="Dashboard navigation"
      >
        <div className="flex flex-col h-full p-4 lg:p-4">
          {/* Mobile close button */}
          <button
            className="lg:hidden mb-4 p-2 rounded-lg hover:bg-accent transition-colors"
            onClick={onClose}
            aria-label="Close navigation menu"
          >
            <X className="h-6 w-6" />
          </button>

          <nav className="space-y-1 flex-1">
            {navigation.map((item) => (
              <NavLink key={item.href} href={item.href} icon={item.icon} onClick={onClose}>
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-auto pt-4 border-t">
            <form action={logout}>
              <Button
                variant="ghost"
                className="w-full justify-start"
                type="submit"
                onClick={onClose}
              >
                <LogOut className="mr-2 h-4 w-4" />
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </aside>
    </>
  );
}

function NavLink({
  href,
  icon: Icon,
  children,
  onClick,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
    >
      <Icon className="h-5 w-5" />
      <span>{children}</span>
    </Link>
  );
}