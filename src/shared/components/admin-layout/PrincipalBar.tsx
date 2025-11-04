import React from 'react';
import { Bell, Menu, Star } from 'lucide-react';

const PrincipalBar = () => {
  const notifications = [
    {
      id: 1,
      icon: <Menu className="w-6 h-6" />,
      text: "A Value Currently Running",
      badge: "NR",
      badgeColor: "bg-yellow-200",
      hasNotification: true,
      timestamp: "2 min ago"
    },
    {
      id: 2,
      icon: <Menu className="w-6 h-6" />,
      text: "A Value Currently Running Job",
      badge: "NR",
      badgeColor: "bg-yellow-200",
      hasNotification: true,
      timestamp: "5 min ago"
    }
  ];

  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      { }
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="relative mb-4 p-4 border-2 border-dashed border-purple-500 rounded-lg bg-white"
        >
          <div className="flex items-center justify-between">
            { }
            <div className="flex items-center gap-3">
              <div className="text-gray-700">
                {notification.icon}
              </div>
              <span className="text-gray-800 font-medium">
                {notification.text}
              </span>
            </div>

            { }
            <div className="flex items-center gap-4">
              { }
              <div className="relative">
                <Bell className="w-6 h-6 text-yellow-700" />
                {notification.hasNotification && (
                  <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-600 rounded-full"></span>
                )}
              </div>

              {}
              <div className="relative">
                <div className={`${notification.badgeColor} rounded-full px-6 py-2 flex items-center justify-center`}>
                  <span className="text-yellow-800 font-semibold text-sm">
                    {notification.badge}
                  </span>
                </div>

                {}
                <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-gray-100 rounded-full p-2 shadow-md">
                  <Star className="h-3.w text-yellow-700" />
                </div>
              </div>
            </div>
          </div>

          {}
          <div className="mt-2 text-xs text-gray-500">
            {notification.timestamp}
          </div>
        </div>
      ))}

      {}
      <div className="flex gap-2 mt-4">        <button className="px-4 py-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-colors">
          Ver todas las notificaciones
        </button>
        <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Marcar como leídas
        </button>
      </div>
    </div>
  );
};

export default PrincipalBar;
