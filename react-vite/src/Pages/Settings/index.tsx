import { useState } from 'react';
import { 
  UserIcon,
  BellIcon,
  CogIcon,
  ServerIcon,
  ArrowDownTrayIcon
} from '@heroicons/react/24/outline';

const Settings = () => {
  const [profileData, setProfileData] = useState({
    name: '',
    email: '',
    company: ''
  });

  const [notifications, setNotifications] = useState({
    criticalStock: false,
    advertisingReports: false,
    financialReports: false
  });

  const [apiKeys, setApiKeys] = useState({
    wildberries: '',
    statistics: ''
  });

  const [dataManagement, setDataManagement] = useState({
    autoUpdate: false
  });

  const handleProfileChange = (field: string, value: string) => {
    setProfileData(prev => ({ ...prev, [field]: value }));
  };

  const handleNotificationChange = (field: string, value: boolean) => {
    setNotifications(prev => ({ ...prev, [field]: value }));
  };

  const handleApiKeyChange = (field: string, value: string) => {
    setApiKeys(prev => ({ ...prev, [field]: value }));
  };

  const handleDataManagementChange = (field: string, value: boolean) => {
    setDataManagement(prev => ({ ...prev, [field]: value }));
  };

  const handleSaveProfile = () => {
    console.log('Saving profile:', profileData);
  };

  const handleSaveNotifications = () => {
    console.log('Saving notifications:', notifications);
  };

  const handleCheckConnection = () => {
    console.log('Checking API connection:', apiKeys);
  };

  const handleUpdateBalances = () => {
    console.log('Updating balances');
  };

  const handleUploadSales = () => {
    console.log('Uploading sales');
  };

  const handleExportData = () => {
    console.log('Exporting all data');
  };

  return (
    <div className="flex-1 bg-white">
      {/* Header Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Настройки</h1>
            <p className="text-gray-500">Управление аккаунтом и настройки системы</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">

      {/* 2x2 Grid Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Section - Top Left */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <UserIcon className="w-6 h-6 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Профиль</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Имя
              </label>
              <input
                type="text"
                value={profileData.name}
                onChange={(e) => handleProfileChange('name', e.target.value)}
                placeholder="Введите ваше имя"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email
              </label>
              <input
                type="email"
                value={profileData.email}
                onChange={(e) => handleProfileChange('email', e.target.value)}
                placeholder="your@email.com"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Компания
              </label>
              <input
                type="text"
                value={profileData.company}
                onChange={(e) => handleProfileChange('company', e.target.value)}
                placeholder="Название компании"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          </div>
          
          <button
            onClick={handleSaveProfile}
            className="w-1/2 mt-6 px-1 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors block"
          >
            Сохранить изменения
          </button>
        </div>

        {/* Notifications Section - Top Right */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <BellIcon className="w-6 h-6 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Уведомления</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Критичные остатки</h3>
                <p className="text-sm text-gray-600">Уведомления о товарах с низким остатком</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.criticalStock}
                  onChange={(e) => handleNotificationChange('criticalStock', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Отчеты по рекламе</h3>
                <p className="text-sm text-gray-600">Еженедельные отчеты об эффективности</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.advertisingReports}
                  onChange={(e) => handleNotificationChange('advertisingReports', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>
            
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Финансовые отчеты</h3>
                <p className="text-sm text-gray-600">Ежемесячные финансовые сводки</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={notifications.financialReports}
                  onChange={(e) => handleNotificationChange('financialReports', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>
          </div>
          
          <button
            onClick={handleSaveNotifications}
            className="w-1/2 mt-6 px-1 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors block"
          >
            Сохранить настройки
          </button>
        </div>

        {/* API Integration Section - Bottom Left */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <CogIcon className="w-6 h-6 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">API интеграция</h2>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                API ключ Wildberries
              </label>
              <input
                type="text"
                value={apiKeys.wildberries}
                onChange={(e) => handleApiKeyChange('wildberries', e.target.value)}
                placeholder="Введите ваш API ключ WB"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <p className="text-xs text-gray-500 mt-1">
                Найти в личном кабинете WB → Настройки → Доступ к API
              </p>
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Статистика API ключ
              </label>
              <input
                type="text"
                value={apiKeys.statistics}
                onChange={(e) => handleApiKeyChange('statistics', e.target.value)}
                placeholder="Ключ для статистики WB"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
            </div>
          </div>
          
          <button
            onClick={handleCheckConnection}
            className="w-1/2 mt-6 px-1 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors block"
          >
            Проверить подключение
          </button>
        </div>

        {/* Data Management Section - Bottom Right */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center space-x-3 mb-6">
            <ServerIcon className="w-6 h-6 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">Управление данными</h2>
          </div>
          
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <h3 className="font-medium text-gray-900">Автообновление</h3>
                <p className="text-sm text-gray-600">Обновлять данные каждые 4 часа</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={dataManagement.autoUpdate}
                  onChange={(e) => handleDataManagementChange('autoUpdate', e.target.checked)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-purple-600"></div>
              </label>
            </div>
            
            <div>
              <h3 className="font-medium text-gray-900 mb-3">Синхронизация</h3>
              <div className="flex space-x-3">
                <button
                  onClick={handleUpdateBalances}
                  className="flex-1 px-1 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Обновить остатки
                </button>
                <button
                  onClick={handleUploadSales}
                  className="flex-1 px-1 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  Загрузить продажи
                </button>
              </div>
            </div>
            
            <div>
              <button
                onClick={handleExportData}
                className="w-1/2 px-1 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center space-x-2 block"
              >
                <ArrowDownTrayIcon className="w-4 h-4" />
                <span>Экспорт всех данных</span>
              </button>
              <p className="text-xs text-gray-500 mt-1 text-center">
                Скачать все данные в формате CSV
              </p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Settings;

