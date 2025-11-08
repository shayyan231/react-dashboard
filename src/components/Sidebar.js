import React from 'react';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Calendar, 
  BarChart3, 
  Users, 
  Settings, 
  HelpCircle, 
  LogOut 
} from 'lucide-react';

const Sidebar = () => {
  const menuItems = [
    { icon: LayoutDashboard, text: 'Dashboard' },
    { icon: CheckSquare, text: 'Tasks' },
    { icon: Calendar, text: 'Calendar' },
    { icon: BarChart3, text: 'Analytics' },
    { icon: Users, text: 'Team' },
  ];

  const generalItems = [
    { icon: Settings, text: 'Settings' },
    { icon: HelpCircle, text: 'Help' },
    { icon: LogOut, text: 'Logout' },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white h-screen fixed left-0 top-0 overflow-y-auto">
      <div className="p-6">
        {/* Logo */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold">Dashboard</h1>
        </div>

        {/* Small text menu */}
        <div className="mb-6">
          <p className="text-xs text-gray-400 uppercase tracking-wider">Menu</p>
        </div>

        {/* Links */}
        <div className="space-y-2 mb-8">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 cursor-pointer transition-colors"
              >
                <Icon className="w-5 h-5" />
                <span className="text-sm">{item.text}</span>
              </div>
            );
          })}
        </div>

        {/* General Section */}
        <div className="mb-6">
          <p className="text-xs text-gray-400 uppercase tracking-wider mb-4">General</p>
          <div className="space-y-2">
            {generalItems.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-800 cursor-pointer transition-colors"
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-sm">{item.text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;

