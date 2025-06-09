"use client";

import { faBell, faCircle, faEye } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import { useState } from "react";

// Example notifications for demonstration
const demoNotifications = [
  {
    id: 1,
    title: "طلب جديد",
    message: "تم استلام طلب جديد من حملة الصفوة",
    time: "منذ 5 دقائق",
    unread: true,
    link: "/admin/new-users/1",
  },
  {
    id: 2,
    title: "تبرع وارد",
    message: "تم إضافة تبرع جديد من مؤسسة الخير",
    time: "منذ 3 ساعات",
    unread: true,
    link: "/charity",
  },
  {
    id: 3,
    title: "تحديث حالة الطلب",
    message: "تم تحديث حالة الطلب #123 إلى مكتمل",
    time: "منذ 2 يوم",
    unread: false,
    link: "/admin/bills",
  },
];

function Notification() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState(demoNotifications);
  const unreadCount = notifications.filter((notif) => notif.unread).length;

  const toggleOpen = () => {
    setOpen(!open);
  };

  const closeNotifications = () => {
    setOpen(false);
  };

  const markAsRead = (id) => {
    setNotifications(
      notifications.map((notif) =>
        notif.id === id ? { ...notif, unread: false } : notif
      )
    );
  };

  const markAllAsRead = () => {
    setNotifications(
      notifications.map((notif) => ({ ...notif, unread: false }))
    );
  };

  return (
    <div className="relative">
      <button
        aria-label="الإشعارات"
        onClick={toggleOpen}
        className={`w-9 h-9 flex justify-center items-center ${
          open ? "bg-primary-500" : "bg-gray-100 hover:bg-gray-200"
        } ${
          unreadCount > 0 ? "text-primary-500" : "text-gray-600"
        } rounded-full cursor-pointer transition-all duration-300 relative`}
      >
        <FontAwesomeIcon icon={faBell} className={open ? "text-white" : ""} />
        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center bg-red-500 text-white text-xs font-bold rounded-full">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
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
              {unreadCount > 0 && (
                <button
                  onClick={markAllAsRead}
                  className="text-xs text-primary-500 hover:text-primary-600"
                >
                  تعيين الكل كمقروء
                </button>
              )}
            </div>

            <div className="max-h-80 overflow-y-auto">
              {notifications.length > 0 ? (
                <div>
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-3 border-b transition-colors hover:bg-gray-50 ${
                        notification.unread ? "bg-gray-50" : ""
                      }`}
                    >
                      <div className="flex">
                        <div
                          className={`flex-shrink-0 mt-1 ${
                            notification.unread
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
                            href={notification.link}
                            className="block"
                            onClick={() => markAsRead(notification.id)}
                          >
                            <div className="flex justify-between">
                              <p className="text-sm font-medium text-gray-800">
                                {notification.title}
                              </p>
                              <span className="text-xs text-gray-500">
                                {notification.time}
                              </span>
                            </div>
                            <p className="text-xs text-gray-600 mt-1">
                              {notification.message}
                            </p>
                          </Link>
                        </div>
                        <button
                          onClick={() => markAsRead(notification.id)}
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
                  لا توجد إشعارات جديدة
                </div>
              )}
            </div>

            <div className="p-2 border-t text-center">
              <Link
                href="/notifications"
                className="text-xs text-primary-500 hover:text-primary-600"
                onClick={closeNotifications}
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
