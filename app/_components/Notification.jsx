"use client";

import { faBell } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";

function Notification() {
  const [open, setOpen] = useState(false);
  // const {
  //   notifications,
  //   unreadCount,
  //   isConnected,
  //   getUserNotifications,
  //   deleteNotification,
  //   clearAllNotifications,
  // } = useSocket();

  const toggleOpen = () => {
    setOpen(!open);
    // Refresh notifications when opening
    // if (!open) {
    //   getUserNotifications();
    // }
  };

  const closeNotifications = () => {
    setOpen(false);
  };

  // const markAsRead = (notificationId) => {
  //   // For now, we'll just delete the notification when marked as read
  //   // You might want to add a separate 'markAsRead' event to your backend
  //   deleteNotification(notificationId);
  // };

  // const markAllAsRead = () => {
  //   clearAllNotifications();
  // };

  // // Format notification time
  // const formatTime = (timestamp) => {
  //   if (!timestamp) return "الآن";

  //   const date = new Date(timestamp);
  //   const now = new Date();
  //   const diffInMinutes = Math.floor((now - date) / (1000 * 60));

  //   if (diffInMinutes < 1) return "الآن";
  //   if (diffInMinutes < 60) return `منذ ${diffInMinutes} دقيقة`;

  //   const diffInHours = Math.floor(diffInMinutes / 60);
  //   if (diffInHours < 24) return `منذ ${diffInHours} ساعة`;

  //   const diffInDays = Math.floor(diffInHours / 24);
  //   if (diffInDays < 7) return `منذ ${diffInDays} يوم`;

  //   return date.toLocaleDateString("ar-SA");
  // };

  return (
    <div className="relative">
      <button
        aria-label="الإشعارات"
        onClick={toggleOpen}
        className={`w-9 h-9 flex justify-center items-center ${
          open ? "bg-primary-500" : "bg-gray-100 hover:bg-gray-200"
        } 
        ${"unreadCount > 0" ? "text-primary-500" : "text-gray-600"} 
        rounded-full cursor-pointer transition-all duration-300 relative`}
      >
        <FontAwesomeIcon icon={faBell} className={open ? "text-white" : ""} />
        {/* {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
        {/* Connection status indicator
        {!isConnected && (
          <span className="absolute -bottom-1 -right-1 w-3 h-3 bg-yellow-500 rounded-full border-2 border-white"></span>
        )} */}
      </button>

      {open && (
        <>
          <div
            className="fixed top-0 left-0 w-screen h-screen z-40"
            onClick={closeNotifications}
          ></div>
          <div className="absolute left-0 mt-2 w-80 bg-white rounded-lg shadow-lg z-50 overflow-hidden">
            <div className="flex items-center justify-between p-3 border-b">
              <h3 className="font-semibold text-gray-700">الإشعارات</h3>
              {/* {unreadCount > 0 && (
                <button
                  // onClick={markAllAsRead}
                  className="text-xs text-primary-500 hover:text-primary-600"
                >
                  تعيين الكل كمقروء
                </button>
              )} */}
            </div>

            {/* <div className="max-h-80 overflow-y-auto">
              {notifications.length > 0 ? (
                <div>
                  {notifications.map((notification) => (
                    <div
                      key={notification._id}
                      className={`p-3 border-b transition-colors hover:bg-gray-50 ${
                        !notification.read ? "bg-gray-50" : ""
                      }`}
                    >
                      <div className="flex">
                        <div
                          className={`flex-shrink-0 mt-1 ${
                            !notification.read
                              ? "text-primary-500"
                              : "text-gray-300"
                          }`}
                        >
                          <FontAwesomeIcon
                            icon={faCircle}
                            className="text-xs"
                          />
                        </div>
                        <div className="mr-3 flex-1">
                          <Link
                            href={notification.link || "#"}
                            className="block"
                            onClick={() => markAsRead(notification._id)}
                          >
                            <div className="flex justify-between">
                              <p className="text-sm font-medium text-gray-800">
                                {notification.title}
                              </p>
                              <span className="text-xs text-gray-500">
                                {formatTime(notification.createdAt)}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 mt-1">
                              {notification.message}
                            </p>
                          </Link>
                        </div>
                        <button
                          onClick={() => markAsRead(notification._id)}
                          className="text-gray-400 hover:text-gray-600"
                          title="تعيين كمقروء"
                        >
                          <FontAwesomeIcon icon={faEye} className="text-sm" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="p-4 text-center text-gray-500">
                  {!isConnected ? "جاري الاتصال..." : "لا توجد إشعارات جديدة"}
                </div>
              )}
            </div> */}

            <div className="p-2 border-t text-center">
              <Link
                href="/notifications"
                className="text-xs text-primary-500 hover:text-primary-600"
                // onClick={closeNotifications}
              >
                عرض كل الإشعارات
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default Notification;
