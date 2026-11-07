"use client";

import { Button } from "@/components/ui/button";
import { Bell } from "lucide-react";
import Link from "next/link";

interface NotificationBellProps {
  unreadCount: number;
}

const NotificationBell = ({ unreadCount }: NotificationBellProps) => {
  return (
    <Link href={"/notifications"} className="relative">
      <Button variant={"ghost"} size={"icon"} className={"relative"} title="Notifications">
        <Bell className="w-5 h-5" />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 place-content-center rounded-full bg-red-500 text-[10px] font-bold text-white">
            {unreadCount > 99 ? "99+" : unreadCount}
          </span>
        )}
      </Button>
    </Link>
  );
};

export default NotificationBell;
