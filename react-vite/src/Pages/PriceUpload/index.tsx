import { useState } from 'react';
import { 
  DocumentIcon, 
  CloudArrowUpIcon, 
  ArrowDownTrayIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  DocumentArrowDownIcon
} from '@heroicons/react/24/outline';

interface UploadHistoryItem {
  id: string;
  filename: string;
  date: string;
  status: 'success' | 'warning' | 'error';
  processed: number;
  errors?: number;
}

const PriceUpload = () => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const uploadHistory: UploadHistoryItem[] = [
    {
      id: '1',
      filename: 'costs_november_2024.xlsx',
      date: '2024-11-15 14:30',
      status: 'success',
      processed: 156
    },
    {
      id: '2',
      filename: 'costs_october_2024.xlsx',
      date: '2024-10-31 09:15',
      status: 'success',
      processed: 142
    },
    {
      id: '3',
      filename: 'costs_september_2024.xlsx',
      date: '2024-09-30 16:45',
      status: 'warning',
      processed: 138,
      errors: 3
    }
  ];

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = () => {
    if (selectedFile) {
      // Handle file upload logic here
      console.log('Uploading file:', selectedFile);
      // Reset file selection after upload
      setSelectedFile(null);
    }
  };

  const downloadTemplate = () => {
    // Handle template download logic here
    console.log('Downloading template');
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'success':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'warning':
        return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />;
      case 'error':
        return <ExclamationTriangleIcon className="w-5 h-5 text-red-500" />;
      default:
        return null;
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'success':
        return 'Успешно';
      case 'warning':
        return 'С предупреждениями';
      case 'error':
        return 'Ошибка';
      default:
        return '';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-800';
      case 'warning':
        return 'bg-yellow-100 text-yellow-800';
      case 'error':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="flex-1 bg-white">
      {/* Header Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Загрузка цен</h1>
            <p className="text-gray-500">Управление себестоимостью товаров через Excel файлы</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">

      {/* Info Banner */}
      <div className="mb-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <DocumentIcon className="w-5 h-5 text-blue-600 mt-0.5" />
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">Для корректной загрузки используйте только наш шаблон Excel.</p>
            <p>Файл должен содержать колонки: Артикул, Себестоимость, Валюта (необязательно).</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - File Upload */}
        <div className="lg:col-span-2">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Загрузка файла</h2>
            
            {/* Download Template */}
            <div className="mb-8">
              <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <DocumentArrowDownIcon className="w-6 h-6 text-gray-600 mt-1" />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-2">Скачайте шаблон</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Используйте наш шаблон для правильного формата данных
                  </p>
                  <button
                    onClick={downloadTemplate}
                    className="inline-flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors"
                  >
                    <ArrowDownTrayIcon className="w-4 h-4" />
                    <span>Скачать шаблон Excel</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Upload File */}
            <div className="mb-6">
              <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                <CloudArrowUpIcon className="w-6 h-6 text-gray-600 mt-1" />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900 mb-2">Загрузите заполненный файл</h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Поддерживаются форматы: .xlsx, .xls (до 10 МБ)
                  </p>
                  <div className="flex items-center space-x-4">
                    <input
                      type="file"
                      id="file-upload"
                      accept=".xlsx,.xls"
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <label
                      htmlFor="file-upload"
                      className="inline-flex items-center space-x-2 px-4 py-2 bg-white border border-gray-300 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors cursor-pointer"
                    >
                      <CloudArrowUpIcon className="w-4 h-4" />
                      <span>Choose File</span>
                    </label>
                    <span className="text-sm text-gray-500">
                      {selectedFile ? selectedFile.name : 'No file chosen'}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Upload Button */}
            <button
              onClick={handleUpload}
              disabled={!selectedFile}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
            >
              <CloudArrowUpIcon className="w-5 h-5" />
              <span>Загрузить файл</span>
            </button>
          </div>
        </div>

        {/* Right Column - Statistics */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-gray-900 mb-6">Статистика загрузок</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-1">156</div>
                <div className="text-sm text-gray-600">Обновлено товаров</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-1">98.1%</div>
                <div className="text-sm text-gray-600">Успешно обработано</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">3</div>
                <div className="text-sm text-gray-600">Загрузок в месяц</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-gray-900 mb-1">2.3 МБ</div>
                <div className="text-sm text-gray-600">Средний размер</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Upload History - Full Width */}
      <div className="mt-6">
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-6">История загрузок</h2>
          <div className="space-y-4">
            {uploadHistory.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-4">
                  {getStatusIcon(item.status)}
                  <div>
                    <p className="font-medium text-gray-900">{item.filename}</p>
                    <p className="text-sm text-gray-500">{item.date}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="text-right">
                    <p className="text-sm text-gray-900">
                      Обработано: {item.processed}
                      {item.errors && (
                        <span className="ml-2 text-red-600">
                          Ошибок: {item.errors}
                        </span>
                      )}
                    </p>
                    <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(item.status)}`}>
                      {getStatusText(item.status)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default PriceUpload;
