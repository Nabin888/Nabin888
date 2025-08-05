import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  UsersIcon, 
  DocumentTextIcon, 
  CogIcon, 
  ChartBarIcon, 
  CircleStackIcon, 
  ShieldCheckIcon, 
  KeyIcon, 
  CreditCardIcon, 
  BellIcon, 
  CloudArrowUpIcon,
  HomeIcon
} from '@heroicons/react/24/outline';

const AdminSidebar = ({ activeSection, setActiveSection }) => {
  const { logout } = useAuth();

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: HomeIcon },
    { id: 'users', label: 'User Management', icon: UsersIcon },
    { id: 'content', label: 'Content Management', icon: DocumentTextIcon },
    { id: 'system', label: 'System Configuration', icon: CogIcon },
    { id: 'reports', label: 'Reports & Analytics', icon: ChartBarIcon },
    { id: 'database', label: 'Database Management', icon: CircleStackIcon },
    { id: 'security', label: 'Security Management', icon: ShieldCheckIcon },
    { id: 'permissions', label: 'Permissions Management', icon: KeyIcon },
    { id: 'payments', label: 'Payment Management', icon: CreditCardIcon },
    { id: 'notifications', label: 'Notifications', icon: BellIcon },
    { id: 'backup', label: 'Backup & Recovery', icon: CloudArrowUpIcon },
  ];

  return (
    <div className="w-64 bg-gray-900 text-white flex flex-col">
      <div className="p-6 border-b border-gray-800">
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <p className="text-gray-400 text-sm">MindSpace Administration</p>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <li key={item.id}>
                <button
                  onClick={() => setActiveSection(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-gray-800">
        <button
          onClick={logout}
          className="w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
          </svg>
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default AdminSidebar; 