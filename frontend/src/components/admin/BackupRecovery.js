import React, { useState } from 'react';
import { 
  CloudArrowUpIcon, 
  CloudArrowDownIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon,
  TrashIcon,
  EyeIcon,
  ArrowPathIcon
} from '@heroicons/react/24/outline';

const BackupRecovery = () => {
  const [activeTab, setActiveTab] = useState('backups');
  const [showCreateBackup, setShowCreateBackup] = useState(false);

  const backups = [
    {
      id: 1,
      name: 'Full System Backup',
      type: 'full',
      size: '2.3 GB',
      status: 'completed',
      createdAt: '2024-01-21 18:00:00',
      retention: '30 days',
      location: 'Cloud Storage'
    },
    {
      id: 2,
      name: 'Database Backup',
      type: 'database',
      size: '1.8 GB',
      status: 'completed',
      createdAt: '2024-01-21 12:00:00',
      retention: '7 days',
      location: 'Local Server'
    },
    {
      id: 3,
      name: 'Files Backup',
      type: 'files',
      size: '500 MB',
      status: 'in_progress',
      createdAt: '2024-01-21 06:00:00',
      retention: '90 days',
      location: 'Cloud Storage'
    },
    {
      id: 4,
      name: 'Configuration Backup',
      type: 'config',
      size: '50 MB',
      status: 'failed',
      createdAt: '2024-01-20 18:00:00',
      retention: '365 days',
      location: 'Local Server'
    }
  ];

  const recoveryPoints = [
    {
      id: 1,
      name: 'System Recovery Point',
      type: 'full',
      size: '2.3 GB',
      status: 'available',
      createdAt: '2024-01-21 18:00:00',
      description: 'Complete system state before maintenance'
    },
    {
      id: 2,
      name: 'Database Recovery Point',
      type: 'database',
      size: '1.8 GB',
      status: 'available',
      createdAt: '2024-01-21 12:00:00',
      description: 'Database state before update'
    },
    {
      id: 3,
      name: 'Configuration Recovery Point',
      type: 'config',
      size: '50 MB',
      status: 'corrupted',
      createdAt: '2024-01-20 18:00:00',
      description: 'System configuration backup'
    }
  ];

  const backupStats = {
    totalBackups: 1247,
    totalSize: '45.2 GB',
    lastBackup: '2 hours ago',
    nextScheduled: '6 hours',
    successRate: '98.5%',
    storageUsed: '75%'
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed':
      case 'available':
        return 'bg-green-100 text-green-800';
      case 'in_progress':
        return 'bg-yellow-100 text-yellow-800';
      case 'failed':
      case 'corrupted':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
      case 'available':
        return <CheckCircleIcon className="w-4 h-4 text-green-600" />;
      case 'in_progress':
        return <ClockIcon className="w-4 h-4 text-yellow-600" />;
      case 'failed':
      case 'corrupted':
        return <XCircleIcon className="w-4 h-4 text-red-600" />;
      default:
        return <ExclamationTriangleIcon className="w-4 h-4 text-gray-600" />;
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'full':
        return <CloudArrowUpIcon className="w-5 h-5" />;
      case 'database':
        return <CloudArrowDownIcon className="w-5 h-5" />;
      case 'files':
        return <CloudArrowUpIcon className="w-5 h-5" />;
      case 'config':
        return <CloudArrowUpIcon className="w-5 h-5" />;
      default:
        return <CloudArrowUpIcon className="w-5 h-5" />;
    }
  };

  const CreateBackupModal = () => (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-md">
        <h3 className="text-lg font-semibold mb-4">Create New Backup</h3>
        <form className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Backup Name</label>
            <input type="text" className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Backup Type</label>
            <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2">
              <option value="full">Full System Backup</option>
              <option value="database">Database Backup</option>
              <option value="files">Files Backup</option>
              <option value="config">Configuration Backup</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Storage Location</label>
            <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2">
              <option value="cloud">Cloud Storage</option>
              <option value="local">Local Server</option>
              <option value="external">External Drive</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Retention Period</label>
            <select className="mt-1 block w-full border border-gray-300 rounded-md px-3 py-2">
              <option value="7">7 days</option>
              <option value="30">30 days</option>
              <option value="90">90 days</option>
              <option value="365">1 year</option>
            </select>
          </div>
          <div className="flex space-x-3">
            <button type="submit" className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
              Create Backup
            </button>
            <button type="button" onClick={() => setShowCreateBackup(false)} className="flex-1 bg-gray-300 text-gray-700 px-4 py-2 rounded-md hover:bg-gray-400">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );

  const renderTabContent = () => {
    switch (activeTab) {
      case 'backups':
        return (
          <div className="space-y-6">
            {/* Backup Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <CloudArrowUpIcon className="w-8 h-8 text-blue-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Backups</p>
                    <p className="text-2xl font-bold text-gray-900">{backupStats.totalBackups}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <CloudArrowDownIcon className="w-8 h-8 text-green-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Total Size</p>
                    <p className="text-2xl font-bold text-gray-900">{backupStats.totalSize}</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg shadow p-6">
                <div className="flex items-center">
                  <CheckCircleIcon className="w-8 h-8 text-purple-600" />
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-600">Success Rate</p>
                    <p className="text-2xl font-bold text-gray-900">{backupStats.successRate}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">System Backups</h3>
              <div className="flex space-x-3">
                <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2">
                  <ArrowPathIcon className="w-4 h-4" />
                  <span>Restore</span>
                </button>
                <button
                  onClick={() => setShowCreateBackup(true)}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2"
                >
                  <CloudArrowUpIcon className="w-4 h-4" />
                  <span>Create Backup</span>
                </button>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Backup</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {backups.map((backup) => (
                      <tr key={backup.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{backup.name}</div>
                            <div className="text-sm text-gray-500">{backup.location}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(backup.type)}
                            <span className="text-sm text-gray-900 capitalize">{backup.type}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {backup.size}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {getStatusIcon(backup.status)}
                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(backup.status)}`}>
                              {backup.status.replace('_', ' ')}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {backup.createdAt}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">
                              <EyeIcon className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 hover:text-green-900">
                              <CloudArrowDownIcon className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        );

      case 'recovery':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold text-gray-900">Recovery Points</h3>
              <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center space-x-2">
                <CloudArrowDownIcon className="w-4 h-4" />
                <span>Create Recovery Point</span>
              </button>
            </div>

            <div className="bg-white rounded-lg shadow">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-gray-200">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Recovery Point</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Type</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Size</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Created</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    {recoveryPoints.map((point) => (
                      <tr key={point.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div>
                            <div className="text-sm font-medium text-gray-900">{point.name}</div>
                            <div className="text-sm text-gray-500">{point.description}</div>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center space-x-2">
                            {getTypeIcon(point.type)}
                            <span className="text-sm text-gray-900 capitalize">{point.type}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                          {point.size}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center">
                            {getStatusIcon(point.status)}
                            <span className={`ml-2 inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(point.status)}`}>
                              {point.status}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                          {point.createdAt}
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                          <div className="flex space-x-2">
                            <button className="text-blue-600 hover:text-blue-900">
                              <EyeIcon className="w-4 h-4" />
                            </button>
                            <button className="text-green-600 hover:text-green-900">
                              <CloudArrowDownIcon className="w-4 h-4" />
                            </button>
                            <button className="text-red-600 hover:text-red-900">
                              <TrashIcon className="w-4 h-4" />
                            </button>
                          </div>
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
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Backup & Recovery</h1>
      
      <div className="bg-white rounded-lg shadow">
        {/* Tabs */}
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'backups', label: 'Backups' },
              { id: 'recovery', label: 'Recovery' }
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

      {showCreateBackup && <CreateBackupModal />}
    </div>
  );
};

export default BackupRecovery; 