import React, { useState } from 'react';
import { 
  KeyIcon, 
  UserGroupIcon, 
  ShieldCheckIcon,
  PlusIcon,
  PencilIcon,
  TrashIcon,
  CheckIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const PermissionsManagement = () => {
  const [activeTab, setActiveTab] = useState('roles');
  const [showAddRole, setShowAddRole] = useState(false);

  const roles = [
    {
      id: 1,
      name: 'Super Admin',
      description: 'Full system access and control',
      users: 2,
      permissions: ['all'],
      createdAt: '2024-01-01'
    },
    {
      id: 2,
      name: 'Admin',
      description: 'Administrative access to most features',
      users: 5,
      permissions: ['user_management', 'content_management', 'reports', 'system_config'],
      createdAt: '2024-01-05'
    },
    {
      id: 3,
      name: 'Moderator',
      description: 'Content moderation and user support',
      users: 12,
      permissions: ['content_moderation', 'user_support', 'reports_view'],
      createdAt: '2024-01-10'
    },
    {
      id: 4,
      name: 'User',
      description: 'Standard user access',
      users: 1247,
      permissions: ['profile_edit', 'content_view', 'forum_post'],
      createdAt: '2024-01-15'
    }
  ];

  const permissions = [
    { id: 'user_management', name: 'User Management', description: 'Create, edit, and delete users' },
    { id: 'content_management', name: 'Content Management', description: 'Manage all content and resources' },
    { id: 'content_moderation', name: 'Content Moderation', description: 'Moderate user-generated content' },
    { id: 'system_config', name: 'System Configuration', description: 'Configure system settings' },
    { id: 'reports', name: 'Reports & Analytics', description: 'Access to all reports and analytics' },
    { id: 'reports_view', name: 'View Reports', description: 'View reports and analytics' },
    { id: 'database_management', name: 'Database Management', description: 'Manage database operations' },
    { id: 'security_management', name: 'Security Management', description: 'Manage security settings' },
    { id: 'payment_management', name: 'Payment Management', description: 'Manage payments and billing' },
    { id: 'profile_edit', name: 'Edit Profile', description: 'Edit own profile information' },
    { id: 'content_view', name: 'View Content', description: 'View public content' },
    { id: 'forum_post', name: 'Forum Posts', description: 'Create and edit forum posts' }
  ];

  const AddRoleModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h3 className="text-lg font-semibold mb-4">Add New Role</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Role Name</label>
            <input type="text" className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea rows={3} className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2"></textarea>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {permissions.map((permission) => (
                <div key={permission.id} className="flex items-center space-x-3">
                  <input type="checkbox" id={permission.id} className="rounded" />
                  <label htmlFor={permission.id} className="text-sm text-gray-700">
                    <div className="font-medium">{permission.name}</div>
                    <div className="text-gray-500">{permission.description}</div>
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="flex space-x-3">
            <button type="submit" className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Create Role
            </button>
            <button type="button" onClick={() => setShowAddRole(false)} className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'roles':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">User Roles</h3>
              <button
                onClick={() => setShowAddRole(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center space-x-2"
              >
                <PlusIcon className="w-4 h-4" />
                <span>Add Role</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {roles.map((role) => (
                <div key={role.id} className="bg-white rounded-lg shadow p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <h4 className="text-lg font-semibold text-gray-900">{role.name}</h4>
                      <p className="text-sm text-gray-500">{role.description}</p>
                    </div>
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <PencilIcon className="w-4 h-4" />
                      </button>
                      <button className="text-red-600 hover:text-red-900">
                        <TrashIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Users:</span>
                      <span className="font-medium">{role.users}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Created:</span>
                      <span className="font-medium">{role.createdAt}</span>
                    </div>
                    <div>
                      <span className="text-sm text-gray-600">Permissions:</span>
                      <div className="mt-1 flex flex-wrap gap-1">
                        {role.permissions.length > 3 ? (
                          <>
                            {role.permissions.slice(0, 3).map((perm) => (
                              <span key={perm} className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                                {perm}
                              </span>
                            ))}
                            <span className="inline-flex px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded-full">
                              +{role.permissions.length - 3} more
                            </span>
                          </>
                        ) : (
                          role.permissions.map((perm) => (
                            <span key={perm} className="inline-flex px-2 py-1 text-xs bg-blue-100 text-blue-800 rounded-full">
                              {perm}
                            </span>
                          ))
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'permissions':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900">Available Permissions</h3>
            
            <div className="bg-white rounded-lg shadow">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Permission</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Roles</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {permissions.map((permission) => (
                      <tr key={permission.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                          {permission.name}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-500">
                          {permission.description}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          <div className="flex flex-wrap gap-1">
                            {roles.filter(role => role.permissions.includes(permission.id) || role.permissions.includes('all')).map(role => (
                              <span key={role.id} className="inline-flex px-2 py-1 text-xs bg-green-100 text-green-800 rounded-full">
                                {role.name}
                              </span>
                            ))}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <button className="text-blue-600 hover:text-blue-900">
                            Edit
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Permissions Management</h1>
      
      <div className="bg-white rounded-lg shadow">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'roles', label: 'User Roles' },
              { id: 'permissions', label: 'Permissions' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`py-4 px-1 border-b-2 font-medium text-sm ${
                  activeTab === tab.id
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>
        </div>
        
        {/* Tab Content */}
        <div className="p-6">
          {renderTabContent()}
        </div>
      </div>

      {showAddRole && <AddRoleModal />}
    </div>
  );
};

export default PermissionsManagement; 