import { 
  DocumentArrowDownIcon,
  CalendarIcon,
  EyeIcon,
  PrinterIcon,
  ShareIcon
} from '@heroicons/react/24/outline';

const Reports = () => {

  const reports = [
    {
      id: 'sales-summary',
      title: 'Sales Summary Report',
      description: 'Comprehensive overview of sales performance and trends',
      lastGenerated: '2024-01-15',
      status: 'Ready',
      type: 'PDF',
      size: '2.4 MB'
    },
    {
      id: 'user-analytics',
      title: 'User Analytics Report',
      description: 'Detailed user behavior and engagement metrics',
      lastGenerated: '2024-01-14',
      status: 'Ready',
      type: 'Excel',
      size: '1.8 MB'
    },
    {
      id: 'financial-summary',
      title: 'Financial Summary',
      description: 'Revenue, expenses, and profitability analysis',
      lastGenerated: '2024-01-13',
      status: 'Generating',
      type: 'PDF',
      size: '3.2 MB'
    },
    {
      id: 'marketing-performance',
      title: 'Marketing Performance',
      description: 'Campaign effectiveness and ROI analysis',
      lastGenerated: '2024-01-12',
      status: 'Ready',
      type: 'PowerPoint',
      size: '4.1 MB'
    },
    {
      id: 'inventory-report',
      title: 'Inventory Report',
      description: 'Stock levels, turnover rates, and recommendations',
      lastGenerated: '2024-01-11',
      status: 'Ready',
      type: 'Excel',
      size: '1.2 MB'
    },
    {
      id: 'customer-insights',
      title: 'Customer Insights',
      description: 'Customer demographics, preferences, and lifetime value',
      lastGenerated: '2024-01-10',
      status: 'Failed',
      type: 'PDF',
      size: '2.8 MB'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Ready':
        return 'bg-green-100 text-green-800';
      case 'Generating':
        return 'bg-yellow-100 text-yellow-800';
      case 'Failed':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'PDF':
        return 'bg-red-100 text-red-800';
      case 'Excel':
        return 'bg-green-100 text-green-800';
      case 'PowerPoint':
        return 'bg-orange-100 text-orange-800';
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
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Отчеты</h1>
            <p className="text-gray-500">Генерация и управление бизнес-отчетами</p>
          </div>
          <div className="flex space-x-3">
            <button className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center">
              <CalendarIcon className="w-4 h-4 mr-2" />
              Запланировать отчет
            </button>
            <button className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 flex items-center">
              <DocumentArrowDownIcon className="w-4 h-4 mr-2" />
              Создать новый
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8 space-y-6">

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <button className="p-4 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 text-left">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-gray-900">Sales Report</h3>
            <DocumentArrowDownIcon className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-sm text-gray-600">Generate sales performance report</p>
        </button>

        <button className="p-4 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 text-left">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-gray-900">User Report</h3>
            <DocumentArrowDownIcon className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-sm text-gray-600">Generate user analytics report</p>
        </button>

        <button className="p-4 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 text-left">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-gray-900">Financial Report</h3>
            <DocumentArrowDownIcon className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-sm text-gray-600">Generate financial summary report</p>
        </button>

        <button className="p-4 bg-white rounded-lg border border-gray-200 hover:bg-gray-50 text-left">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-medium text-gray-900">Custom Report</h3>
            <DocumentArrowDownIcon className="w-5 h-5 text-gray-400" />
          </div>
          <p className="text-sm text-gray-600">Create a custom report</p>
        </button>
      </div>

      {/* Reports List */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Recent Reports</h3>
          <p className="text-gray-600">View and manage your generated reports</p>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Report
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Last Generated
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Size
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {reports.map((report) => (
                <tr key={report.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4">
                    <div>
                      <div className="text-sm font-medium text-gray-900">{report.title}</div>
                      <div className="text-sm text-gray-500">{report.description}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getTypeColor(report.type)}`}>
                      {report.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusColor(report.status)}`}>
                      {report.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {report.lastGenerated}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {report.size}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button className="text-blue-600 hover:text-blue-900">
                        <EyeIcon className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <DocumentArrowDownIcon className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <PrinterIcon className="w-4 h-4" />
                      </button>
                      <button className="text-gray-600 hover:text-gray-900">
                        <ShareIcon className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Scheduled Reports */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Scheduled Reports</h3>
          <p className="text-gray-600">Automatically generated reports</p>
        </div>
        
        <div className="p-6">
          <div className="space-y-4">
            {[
              {
                name: 'Weekly Sales Summary',
                frequency: 'Every Monday at 9:00 AM',
                nextRun: '2024-01-22 09:00',
                status: 'Active'
              },
              {
                name: 'Monthly Financial Report',
                frequency: '1st of every month at 8:00 AM',
                nextRun: '2024-02-01 08:00',
                status: 'Active'
              },
              {
                name: 'Daily User Analytics',
                frequency: 'Every day at 6:00 PM',
                nextRun: '2024-01-16 18:00',
                status: 'Paused'
              }
            ].map((schedule, index) => (
              <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                <div>
                  <h4 className="font-medium text-gray-900">{schedule.name}</h4>
                  <p className="text-sm text-gray-600">{schedule.frequency}</p>
                  <p className="text-xs text-gray-500">Next run: {schedule.nextRun}</p>
                </div>
                <div className="flex items-center space-x-3">
                  <span className={`px-2 py-1 text-xs font-semibold rounded-full ${
                    schedule.status === 'Active' 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-yellow-100 text-yellow-800'
                  }`}>
                    {schedule.status}
                  </span>
                  <button className="text-sm text-blue-600 hover:text-blue-900">
                    Edit
                  </button>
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

export default Reports;

