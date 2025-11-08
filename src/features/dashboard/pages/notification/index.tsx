"use client";

import { useState } from "react";
import { Bell, Trash2, CheckCircle2, MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";

type Notification = {
  id: string;
  title: string;
  message: string;
  time: string;
  type: "system" | "activity" | "reminder";
  read: boolean;
};

export function NotificationsPage() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      title: "New Login Detected",
      message: "A new login was detected from Chrome on Windows.",
      time: "2 hours ago",
      type: "system",
      read: false,
    },
    {
      id: "2",
      title: "Task Reminder",
      message: "Follow up with client Sarah Johnson.",
      time: "5 hours ago",
      type: "reminder",
      read: false,
    },
    {
      id: "3",
      title: "New Activity",
      message: "Mike updated Deal #D-256 in CRM.",
      time: "1 day ago",
      type: "activity",
      read: true,
    },
  ]);

  const markAllRead = () => {
    setNotifications((prev) =>
      prev.map((n) => ({ ...n, read: true }))
    );
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-bold tracking-tight sm:text-2xl">Notifications</h1>
        <div className="flex gap-2">
          <Button variant="outline" onClick={markAllRead}>
            <CheckCircle2 className="mr-2 h-4 w-4" /> Mark All as Read
          </Button>
          <Button variant="destructive" onClick={clearAll}>
            <Trash2 className="mr-2 h-4 w-4" /> Clear All
          </Button>
        </div>
      </div>

      {/* Notifications List */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-medium">Recent Notifications</CardTitle>
          <CardDescription>
            {notifications.length} notifications
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          {notifications.length > 0 ? (
            notifications.map((n, index) => (
              <div
                key={n.id}
                className={`flex justify-between items-start gap-4 p-4 ${
                  index !== notifications.length - 1 ? "border-b" : ""
                } ${!n.read ? "bg-muted/30" : ""}`}
              >
                <div className="flex gap-3 items-start">
                  <div
                    className={`flex h-8 w-8 items-center justify-center rounded-full ${
                      n.type === "system"
                        ? "bg-blue-100 text-blue-700"
                        : n.type === "reminder"
                        ? "bg-amber-100 text-amber-700"
                        : "bg-green-100 text-green-700"
                    }`}
                  >
                    <Bell className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="font-medium text-sm">{n.title}</p>
                    <p className="text-muted-foreground text-xs mt-1">{n.message}</p>
                    <span className="text-muted-foreground text-xs">{n.time}</span>
                  </div>
                </div>

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" size="icon">
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Actions</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>Mark as unread</DropdownMenuItem>
                    <DropdownMenuItem>View details</DropdownMenuItem>
                    <DropdownMenuItem className="text-red-600">
                      Delete
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-12">
              <Bell className="h-10 w-10 mb-4 text-muted-foreground" />
              <p className="font-medium">No notifications</p>
              <p className="text-sm text-muted-foreground">
                You’re all caught up!
              </p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
