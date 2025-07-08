"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";
import { revalidate } from "../actions/general-actions";

export const useSocket = () => {
  const socketRef = useRef(null);
  const [isConnected, setIsConnected] = useState(false);
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [connectionError, setConnectionError] = useState(null);

  // let toastMessage = "";

  // Get token from Redux store (adjust selector based on your store structure)
  const role = useSelector((state) => state?.auth?.user?.role ?? null);
  const token = useSelector((state) => state?.auth.token ?? null);

  const isAuthenticated = Boolean(token);

  // Cleanup function
  const cleanup = useCallback(() => {
    if (socketRef.current) {
      // console.log("🧹 Cleaning up socket connection");
      socketRef.current.removeAllListeners();
      socketRef.current.disconnect();
      socketRef.current = null;
    }
    setIsConnected(false);
    setConnectionError(null);
  }, []);

  useEffect(() => {
    // Cleanup previous connection
    cleanup();

    if (!isAuthenticated || !token) {
      // console.log(
      //   "❌ Not authenticated or no token, skipping socket connection"
      // );
      return;
    }

    // console.log(
    //   "🔌 Initializing socket connection with token:",
    //   token.substring(0, 20) + "..."
    // );

    // Initialize socket connection
    const socket = io("http://localhost:8000", {
      auth: {
        token: token,
      },
      transports: ["polling", "websocket"], // Try polling first, then websocket
      path: "/socket.io/",
      timeout: 20000,
      forceNew: true,
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      autoConnect: true,
      upgrade: true,
      rememberUpgrade: false,
    });

    // console.log("✅ Socket instance created");
    socketRef.current = socket;

    // Connection events
    socket.on("connect", () => {
      // console.log("🎉 Socket connected successfully with ID:", socket.id);
      setIsConnected(true);
      setConnectionError(null);

      // Get user notifications on connection
      socket.emit("getUserNotifications");
    });

    socket.on("disconnect", (reason) => {
      // console.log("💔 Socket disconnected:", reason);
      setIsConnected(false);

      // Handle different disconnect reasons
      if (reason === "io server disconnect") {
        // Server disconnected the client, manual reconnection needed
        // console.log(
        //   "🔄 Server disconnected client, attempting manual reconnection..."
        // );
        setTimeout(() => {
          if (socketRef.current) {
            socketRef.current.connect();
          }
        }, 1000);
      }
    });

    socket.on("connect_error", (error) => {
      // console.error("❌ Socket connection error:", error.message);
      // console.error("Error details:", error);
      setIsConnected(false);
      setConnectionError(error.message);

      // Handle authentication errors
      if (error.message.includes("Authentication error")) {
        // console.error("🔐 Authentication failed, token might be invalid");
        // You might want to trigger a token refresh or logout here
        // dispatch(logout()); // Uncomment if you have a logout action
      }
    });

    socket.on("reconnect", (attemptNumber) => {
      // console.log("🔄 Socket reconnected after", attemptNumber, "attempts");
      setIsConnected(true);
      setConnectionError(null);

      // Re-fetch notifications after reconnection
      socket.emit("getUserNotifications");
    });

    socket.on("reconnect_error", (error) => {
      // console.error("🔄❌ Socket reconnection error:", error);
      setConnectionError(`Reconnection failed: ${error.message}`);
    });

    socket.on("reconnect_failed", () => {
      // console.error("🔄💀 Socket reconnection failed after all attempts");
      setConnectionError("Failed to reconnect after multiple attempts");
    });

    // Notification events
    socket.on("userNotifications", (userNotifications) => {
      // console.log("📋 Received user notifications:", userNotifications.length);
      if (Array.isArray(userNotifications)) {
        setNotifications(userNotifications);
        setUnreadCount(userNotifications.filter((n) => !n.read).length);
      } else {
        // console.error("❌ Invalid notifications format received");
        setNotifications([]);
        setUnreadCount(0);
      }
    });

    socket.on("newNotification", (notification) => {
      // console.log("🔔 New notification received:", notification.title);
      if (notification && notification._id) {
        setNotifications((prev) => {
          // Check if notification already exists to avoid duplicates
          const exists = prev.some((n) => n._id === notification._id);
          if (exists) {
            // console.log("⚠️ Duplicate notification prevented");
            return prev;
          }

          // if (notification?.message !== toastMessage) {
          //   toast.info(notification?.message || "Not Correct!");

          //   toastMessage = notification?.message || "";
          // }

          return [notification, ...prev];
        });

        // Only increment unread count if notification is unread
        if (!notification.read) {
          setUnreadCount((prev) => prev + 1);
        }

        // Call the callback if provided (for page revalidation)
        if (role) {
          revalidate(role);
        }
      }
    });

    socket.on("notificationDeleted", (notificationId) => {
      // console.log("🗑️ Notification deleted:", notificationId);
      setNotifications((prev) => {
        const deletedNotification = prev.find((n) => n._id === notificationId);
        const filtered = prev.filter((n) => n._id !== notificationId);

        // Decrease unread count if deleted notification was unread
        if (deletedNotification && !deletedNotification.read) {
          setUnreadCount((prevCount) => Math.max(0, prevCount - 1));
        }

        return filtered;
      });
    });

    socket.on("notificationsCleared", () => {
      // console.log("🧹 All notifications cleared");
      setNotifications([]);
      setUnreadCount(0);
    });

    socket.on("error", (error) => {
      // console.error("⚠️ Socket error:", error);
      setConnectionError(`Socket error: ${error}`);
    });

    // Cleanup on unmount or dependency change
    return cleanup;
  }, [isAuthenticated, token, cleanup, role]);

  // Socket methods with connection checks
  const emit = useCallback(
    (event, data) => {
      if (socketRef.current && isConnected) {
        // console.log(
        //   `📤 Emitting event: ${event}`,
        //   data ? "with data" : "without data"
        // );
        socketRef.current.emit(event, data);
        return true;
      } else {
        // console.warn(`⚠️ Cannot emit ${event}: socket not connected`);
        return false;
      }
    },
    [isConnected]
  );

  const getUserNotifications = useCallback(() => {
    // console.log("📋 Requesting user notifications");
    return emit("getUserNotifications");
  }, [emit]);

  const addNotification = useCallback(
    (notificationData) => {
      // console.log("➕ Adding notification:", notificationData.title);
      return emit("addNotification", notificationData);
    },
    [emit]
  );

  const deleteNotification = useCallback(
    (notificationId) => {
      // console.log("🗑️ Deleting notification:", notificationId);
      return emit("deleteNotification", notificationId);
    },
    [emit]
  );

  const clearAllNotifications = useCallback(() => {
    // console.log("🧹 Clearing all notifications");
    return emit("clearAllNotifications");
  }, [emit]);

  // Method to manually reconnect
  const reconnect = useCallback(() => {
    if (socketRef.current) {
      // console.log("🔄 Manual reconnection attempt");
      socketRef.current.connect();
    }
  }, []);

  return {
    isConnected,
    notifications,
    unreadCount,
    connectionError,
    getUserNotifications,
    addNotification,
    deleteNotification,
    clearAllNotifications,
    reconnect,
    emit,
  };
};
