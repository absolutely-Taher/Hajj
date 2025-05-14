"use client";

import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faGlobe,
  faLock,
  faShield,
  faToggleOn,
  faToggleOff,
  faCheck,
  faEnvelope,
  faCircleInfo,
  faLanguage,
  faMoon,
  faSun,
  faArrowRight,
} from "@fortawesome/free-solid-svg-icons";

export default function Page() {
  const [settings, setSettings] = useState({
    notifications: {
      email: true,
      browser: true,
      marketing: false,
      updates: true,
    },
    privacy: {
      twoFactor: false,
      publicProfile: true,
      dataSharing: false,
    },
    theme: "light",
    currencies: {
      primary: "SAR",
    },
  });

  const handleToggle = (category, setting) => {
    setSettings({
      ...settings,
      [category]: {
        ...settings[category],
        [setting]: !settings[category][setting],
      },
    });
  };

  const handleThemeChange = (theme) => {
    setSettings({
      ...settings,
      theme: theme,
    });
  };

  return (
    <div className="space-y-6">
      <section className="bg-white rounded-2xl shadow-md p-6">
        <h1 className="text-xl font-bold text-gray-800 mb-5">الإعدادات</h1>

        {/* Theme Settings */}
        {/* <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <FontAwesomeIcon
              icon={settings.theme === "light" ? faSun : faMoon}
              className="text-primary-400"
            />
            <h2 className="text-lg font-medium">المظهر</h2>
          </div>

          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex flex-wrap gap-4">
              <button
                onClick={() => handleThemeChange("light")}
                className={`flex-1 sm:flex-none px-6 py-3 rounded-lg border transition-all flex flex-col items-center gap-2 ${
                  settings.theme === "light"
                    ? "bg-primary-300 border-primary-400 text-primary-500"
                    : "border-gray-300 bg-white hover:bg-gray-100"
                }`}
              >
                <FontAwesomeIcon icon={faSun} className="text-2xl" />
                <span>فاتح</span>
              </button>

              <button
                onClick={() => handleThemeChange("dark")}
                className={`flex-1 sm:flex-none px-6 py-3 rounded-lg border transition-all flex flex-col items-center gap-2 ${
                  settings.theme === "dark"
                    ? "bg-primary-300 border-primary-400 text-primary-500"
                    : "border-gray-300 bg-white hover:bg-gray-100"
                }`}
              >
                <FontAwesomeIcon icon={faMoon} className="text-2xl" />
                <span>داكن</span>
              </button>

              <button
                onClick={() => handleThemeChange("system")}
                className={`flex-1 sm:flex-none px-6 py-3 rounded-lg border transition-all flex flex-col items-center gap-2 ${
                  settings.theme === "system"
                    ? "bg-primary-300 border-primary-400 text-primary-500"
                    : "border-gray-300 bg-white hover:bg-gray-100"
                }`}
              >
                <div className="text-2xl flex">
                  <FontAwesomeIcon icon={faSun} className="text-2xl -mr-1" />
                  <FontAwesomeIcon icon={faMoon} className="text-2xl -ml-1" />
                </div>
                <span>تلقائي</span>
              </button>
            </div>
          </div>
        </div> */}

        {/* Notification Settings */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-4">
            <FontAwesomeIcon icon={faBell} className="text-primary-400" />
            <h2 className="text-lg font-medium">الإشعارات</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <FontAwesomeIcon icon={faEnvelope} />
                </div>
                <div>
                  <h3 className="font-medium">إشعارات البريد الإلكتروني</h3>
                  <p className="text-sm text-gray-500">
                    استقبال التنبيهات والتحديثات عبر البريد الإلكتروني
                  </p>
                </div>
              </div>

              <button
                onClick={() => handleToggle("notifications", "email")}
                className="text-2xl"
                aria-label={
                  settings.notifications.email
                    ? "تعطيل إشعارات البريد"
                    : "تفعيل إشعارات البريد"
                }
              >
                <FontAwesomeIcon
                  icon={settings.notifications.email ? faToggleOn : faToggleOff}
                  className={
                    settings.notifications.email
                      ? "text-primary-400"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-orange-100 text-orange-600 flex items-center justify-center">
                  <FontAwesomeIcon icon={faBell} />
                </div>
                <div>
                  <h3 className="font-medium">إشعارات المتصفح</h3>
                  <p className="text-sm text-gray-500">
                    استقبال إشعارات عند استخدام الموقع
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle("notifications", "browser")}
                className="text-2xl"
                aria-label={
                  settings.notifications.browser
                    ? "تعطيل إشعارات المتصفح"
                    : "تفعيل إشعارات المتصفح"
                }
              >
                <FontAwesomeIcon
                  icon={
                    settings.notifications.browser ? faToggleOn : faToggleOff
                  }
                  className={
                    settings.notifications.browser
                      ? "text-primary-400"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-purple-100 text-purple-600 flex items-center justify-center">
                  <FontAwesomeIcon icon={faCircleInfo} />
                </div>
                <div>
                  <h3 className="font-medium">إشعارات التحديثات</h3>
                  <p className="text-sm text-gray-500">
                    استقبال إشعارات عن التحديثات الجديدة والمميزات
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle("notifications", "updates")}
                className="text-2xl"
                aria-label={
                  settings.notifications.updates
                    ? "تعطيل إشعارات التحديثات"
                    : "تفعيل إشعارات التحديثات"
                }
              >
                <FontAwesomeIcon
                  icon={
                    settings.notifications.updates ? faToggleOn : faToggleOff
                  }
                  className={
                    settings.notifications.updates
                      ? "text-primary-400"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center">
                  <FontAwesomeIcon icon={faEnvelope} />
                </div>
                <div>
                  <h3 className="font-medium">الرسائل التسويقية</h3>
                  <p className="text-sm text-gray-500">
                    استقبال عروض وحملات تسويقية
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle("notifications", "marketing")}
                className="text-2xl"
                aria-label={
                  settings.notifications.marketing
                    ? "تعطيل الرسائل التسويقية"
                    : "تفعيل الرسائل التسويقية"
                }
              >
                <FontAwesomeIcon
                  icon={
                    settings.notifications.marketing ? faToggleOn : faToggleOff
                  }
                  className={
                    settings.notifications.marketing
                      ? "text-primary-400"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>
          </div>
        </div>

        {/* Privacy Settings */}
        {/* <div className="mb-4">
          <div className="flex items-center gap-2 mb-4">
            <FontAwesomeIcon icon={faShield} className="text-primary-400" />
            <h2 className="text-lg font-medium">الخصوصية والأمان</h2>
          </div>

          <div className="space-y-4">
            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center">
                  <FontAwesomeIcon icon={faLock} />
                </div>
                <div>
                  <h3 className="font-medium">المصادقة الثنائية</h3>
                  <p className="text-sm text-gray-500">
                    تأمين حسابك بطبقة حماية إضافية
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle("privacy", "twoFactor")}
                className="text-2xl"
                aria-label={
                  settings.privacy.twoFactor
                    ? "تعطيل المصادقة الثنائية"
                    : "تفعيل المصادقة الثنائية"
                }
              >
                <FontAwesomeIcon
                  icon={settings.privacy.twoFactor ? faToggleOn : faToggleOff}
                  className={
                    settings.privacy.twoFactor
                      ? "text-primary-400"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                  <FontAwesomeIcon icon={faGlobe} />
                </div>
                <div>
                  <h3 className="font-medium">الملف الشخصي العام</h3>
                  <p className="text-sm text-gray-500">
                    السماح للمستخدمين برؤية ملفك الشخصي
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle("privacy", "publicProfile")}
                className="text-2xl"
                aria-label={
                  settings.privacy.publicProfile
                    ? "جعل الملف الشخصي خاص"
                    : "جعل الملف الشخصي عام"
                }
              >
                <FontAwesomeIcon
                  icon={
                    settings.privacy.publicProfile ? faToggleOn : faToggleOff
                  }
                  className={
                    settings.privacy.publicProfile
                      ? "text-primary-400"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>

            <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-yellow-100 text-yellow-600 flex items-center justify-center">
                  <FontAwesomeIcon icon={faShield} />
                </div>
                <div>
                  <h3 className="font-medium">مشاركة البيانات</h3>
                  <p className="text-sm text-gray-500">
                    السماح بمشاركة بياناتك لتحسين الخدمات
                  </p>
                </div>
              </div>
              <button
                onClick={() => handleToggle("privacy", "dataSharing")}
                className="text-2xl"
                aria-label={
                  settings.privacy.dataSharing
                    ? "تعطيل مشاركة البيانات"
                    : "تفعيل مشاركة البيانات"
                }
              >
                <FontAwesomeIcon
                  icon={settings.privacy.dataSharing ? faToggleOn : faToggleOff}
                  className={
                    settings.privacy.dataSharing
                      ? "text-primary-400"
                      : "text-gray-400"
                  }
                />
              </button>
            </div>
          </div>
        </div> */}

        <div className="flex justify-end mt-8">
          <button className="flex items-center gap-2 px-5 py-2 bg-primary-400 text-white rounded-lg hover:bg-primary-500 transition-all">
            <span>حفظ التغييرات</span>
            <FontAwesomeIcon icon={faCheck} />
          </button>
        </div>
      </section>

      <section className="bg-white rounded-2xl shadow-md p-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-medium text-red-600">حذف الحساب</h2>
            <p className="text-sm text-gray-500 mt-1">
              إجراء غير قابل للاسترجاع. سيتم حذف جميع بياناتك نهائياً.
            </p>
          </div>
          <button className="px-4 py-2 border border-red-500 text-red-600 rounded-lg hover:bg-red-50 transition-all">
            حذف الحساب
          </button>
        </div>
      </section>
    </div>
  );
}
