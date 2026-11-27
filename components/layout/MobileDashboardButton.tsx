"use client";

import { LayoutGridCircles } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { usePathname } from "next/navigation";

export default function MobileDashboardButton() {
  const pathname = usePathname();
  const isDashboardRoute = pathname?.startsWith("/dashboard");

  if (isDashboardRoute) return null;

  return (
    <Link href="/dashboard" className="md:hidden">
      <Button variant={"ghost"} size={"icon"} title="Dashboard">
        <LayoutGridCircles />
      </Button>
    </Link>
  );
}