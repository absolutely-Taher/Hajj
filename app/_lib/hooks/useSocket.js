"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { io } from "socket.io-client";
import { revalidate } from "../actions/general-actions";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL;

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
      return;
    }

    // Initialize socket connection
    const socket = io(
      SOCKET_URL || "https://igatha-production.up.railway.app",
      {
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
      }
    );

    socketRef.current = socket;

    // Connection events
    socket.on("connect", () => {
      setIsConnected(true);
      setConnectionError(null);

      // Get user notifications on connection
      socket.emit("getUserNotifications");
    });

    socket.on("disconnect", (reason) => {
      setIsConnected(false);

      // Handle different disconnect reasons
      if (reason === "io server disconnect") {
        setTimeout(() => {
          if (socketRef.current) {
            socketRef.current.connect();
          }
        }, 1000);
      }
    });

    socket.on("connect_error", (error) => {
      setIsConnected(false);
      setConnectionError(error.message);

      // Handle authentication errors
      // if (error.message.includes("Authentication error")) {
      //   // You might want to trigger a token refresh or logout here
      //   // logoutAction();
      // }
    });

    socket.on("reconnect", (attemptNumber) => {
      setIsConnected(true);
      setConnectionError(null);

      // Re-fetch notifications after reconnection
      socket.emit("getUserNotifications");
    });

    socket.on("reconnect_error", (error) => {
      setConnectionError(`Reconnection failed: ${error.message}`);
    });

    socket.on("reconnect_failed", () => {
      setConnectionError("Failed to reconnect after multiple attempts");
    });

    // Notification events
    socket.on("userNotifications", (userNotifications) => {
      if (Array.isArray(userNotifications)) {
        setNotifications(userNotifications);
        setUnreadCount(userNotifications.filter((n) => !n.read).length);
      } else {
        setNotifications([]);
        setUnreadCount(0);
      }
    });

    socket.on("newNotification", (notification) => {
      if (notification && notification._id) {
        setNotifications((prev) => {
          // Check if notification already exists to avoid duplicates
          const exists = prev.some((n) => n._id === notification._id);
          if (exists) {
            return prev;
          }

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
      setNotifications([]);
      setUnreadCount(0);
    });

    socket.on("error", (error) => {
      setConnectionError(`Socket error: ${error}`);
    });

    // Cleanup on unmount or dependency change
    return cleanup;
  }, [isAuthenticated, token, cleanup, role]);

  // Socket methods with connection checks
  const emit = useCallback(
    (event, data) => {
      if (socketRef.current && isConnected) {
        socketRef.current.emit(event, data);
        return true;
      } else {
        return false;
      }
    },
    [isConnected]
  );

  const getUserNotifications = useCallback(() => {
    return emit("getUserNotifications");
  }, [emit]);

  const addNotification = useCallback(
    (notificationData) => {
      return emit("addNotification", notificationData);
    },
    [emit]
  );

  const deleteNotification = useCallback(
    (notificationId) => {
      return emit("deleteNotification", notificationId);
    },
    [emit]
  );

  const clearAllNotifications = useCallback(() => {
    return emit("clearAllNotifications");
  }, [emit]);

  // Method to manually reconnect
  const reconnect = useCallback(() => {
    if (socketRef.current) {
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
