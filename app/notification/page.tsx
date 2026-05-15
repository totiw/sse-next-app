"use client";

import { SubmitEvent, useEffect, useState } from "react";

type Notification = {
  id: string;
  userId: string | null;
  type: string;
  message: string;
  createdAt: string;
};

type OnlineUsersData = {
  type: string;
  count: number;
};

type CurrentUsersData = {
  type: string;
  userId: string;
};

const HOST = process.env.NEXT_PUBLIC_HOST;
const PORT = process.env.NEXT_PUBLIC_PORT;

export default function Notification() {
  const [connectionStatus, setConnectionStatus] = useState<"connecting" | "connected" | "reconnecting">("connecting");
  const [activeUsers, setActiveUsers] = useState<OnlineUsersData | null>(null);
  const [currentUsers, setCurrentUsers] = useState<CurrentUsersData | null>(null);
  const [notifications, setNotifications] = useState<Notification[]>([]);

  console.log(currentUsers);
  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await fetch(`http://${HOST}:${PORT}/notify`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ message: e.target.message.value, userId: currentUsers?.userId || null }),
      });
      if (!response.ok) {
        throw new Error("Failed to send notification");
      }
    } catch (error) {
      console.error("Error sending notification:", error);
    } finally {
      e.target.message.value = "";
    }
  };

  useEffect(() => {
    const eventSource = new EventSource(`http://${HOST}:${PORT}/events`);

    eventSource.onmessage = (event) => {
      const data = JSON.parse(event.data);
      switch (data.type) {
        case "connected":
          setCurrentUsers(data);
          setConnectionStatus("connected");
          break;
        case "online-users":
          setActiveUsers(data);
          break;
        case "notification":
          setNotifications((prev) => [...prev, data]);
          break;
        default:
          console.warn("Unknown event type:", data.type);
      }
    };

    eventSource.onerror = (error) => {
      setConnectionStatus("reconnecting");
      console.error("SSE error:", error);
    };

    return () => {
      eventSource.close();
    };
  }, []);

  return (
    <div className="p-4 space-y-8">
      <header className="p-4 bg-[#0088cc]">
        <h1 className="text-white">Notification Page</h1>
        <small className="text-white">Online Users: {activeUsers?.count}</small>
      </header>
      <span>Status: {connectionStatus}</span>
      <div className="flex flex-col gap-4 px-8">
        {notifications.map((notification, index) => (
          <div
            key={index}
            className={
              "w-3/12 flex flex-col gap-1 p-2.5 shadow-sm rounded-sm text-zinc-900" +
              (notification.userId === currentUsers?.userId ? " bg-blue-200 self-end" : " bg-gray-100 self-start")
            }
          >
            <span>{notification?.userId ?? "Unknown User"}</span>
            <p>{notification.message}</p>
            <small className="self-end">{new Date(notification.createdAt).toLocaleTimeString()}</small>
          </div>
        ))}
      </div>
      <form onSubmit={handleSubmit} className="flex gap-2 w-full">
        <input type="text" name="message" placeholder="Enter message" className="flex-1 p-2.5 rounded-sm shadow-sm" />
        <button type="submit" className="p-2.5 bg-[#0088cc] text-white rounded-sm">
          Send Notification
        </button>
      </form>
    </div>
  );
}
