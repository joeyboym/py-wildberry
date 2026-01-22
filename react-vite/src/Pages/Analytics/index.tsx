import { useState } from 'react';
import { 
  FunnelIcon,
  ChartBarIcon,
  CalendarIcon,
  ArrowDownIcon
} from '@heroicons/react/24/outline';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area, BarChart, Bar } from 'recharts';

const Analytics = () => {
  const [selectedPeriod, setSelectedPeriod] = useState('7d');

  const periods = [
    { value: '7d', label: 'Last 7 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: '90d', label: 'Last 90 days' },
    { value: '1y', label: 'Last year' },
  ];

  const conversionData = [
    { name: 'Jan', visitors: 4000, conversions: 240, rate: 6.0 },
    { name: 'Feb', visitors: 3000, conversions: 139, rate: 4.6 },
    { name: 'Mar', visitors: 2000, conversions: 980, rate: 49.0 },
    { name: 'Apr', visitors: 2780, conversions: 390, rate: 14.0 },
    { name: 'May', visitors: 1890, conversions: 480, rate: 25.4 },
    { name: 'Jun', visitors: 2390, conversions: 380, rate: 15.9 },
  ];

  const trafficData = [
    { name: 'Mon', organic: 4000, direct: 2400, social: 2400, paid: 2000 },
    { name: 'Tue', organic: 3000, direct: 1398, social: 2210, paid: 1800 },
    { name: 'Wed', organic: 2000, direct: 9800, social: 2290, paid: 1600 },
    { name: 'Thu', organic: 2780, direct: 3908, social: 2000, paid: 1400 },
    { name: 'Fri', organic: 1890, direct: 4800, social: 2181, paid: 1200 },
    { name: 'Sat', organic: 2390, direct: 3800, social: 2500, paid: 1000 },
    { name: 'Sun', organic: 3490, direct: 4300, social: 2100, paid: 800 },
  ];

  const funnelData = [
    { stage: 'Visitors', count: 10000, percentage: 100 },
    { stage: 'Leads', count: 2500, percentage: 25 },
    { stage: 'Trials', count: 500, percentage: 5 },
    { stage: 'Customers', count: 100, percentage: 1 },
  ];

  return (
    <div className="flex-1 bg-white">
      {/* Header Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Аналитика</h1>
            <p className="text-gray-500">Детальная аналитика производительности бизнеса</p>
          </div>
          <div className="flex items-center space-x-3">
            <div className="flex items-center space-x-2">
              <CalendarIcon className="w-4 h-4 text-gray-500" />
              <select 
                value={selectedPeriod}
                onChange={(e) => setSelectedPeriod(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              >
                {periods.map((period) => (
                  <option key={period.value} value={period.value}>
                    {period.label}
                  </option>
                ))}
              </select>
            </div>
            <button className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700">
              Экспорт данных
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8 space-y-6">

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Conversion Rate</p>
              <p className="text-2xl font-bold text-gray-900">12.5%</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <ArrowDownIcon className="w-4 h-4 mr-1" />
                +2.1% from last period
              </p>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <FunnelIcon className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Total Visitors</p>
              <p className="text-2xl font-bold text-gray-900">45,231</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <ArrowDownIcon className="w-4 h-4 mr-1" />
                +15.3% from last period
              </p>
            </div>
            <div className="p-3 bg-blue-50 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-blue-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Bounce Rate</p>
              <p className="text-2xl font-bold text-gray-900">34.2%</p>
              <p className="text-sm text-red-600 flex items-center mt-1">
                <ArrowDownIcon className="w-4 h-4 mr-1" />
                -5.2% from last period
              </p>
            </div>
            <div className="p-3 bg-red-50 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-red-600" />
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-gray-600">Avg. Session</p>
              <p className="text-2xl font-bold text-gray-900">3m 42s</p>
              <p className="text-sm text-green-600 flex items-center mt-1">
                <ArrowDownIcon className="w-4 h-4 mr-1" />
                +12.5% from last period
              </p>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Conversion Rate Chart */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Conversion Rate Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={conversionData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Area type="monotone" dataKey="rate" stroke="#3B82F6" fill="#3B82F6" fillOpacity={0.1} />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Traffic Sources */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Traffic Sources</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={trafficData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="organic" stackId="a" fill="#3B82F6" />
              <Bar dataKey="direct" stackId="a" fill="#10B981" />
              <Bar dataKey="social" stackId="a" fill="#F59E0B" />
              <Bar dataKey="paid" stackId="a" fill="#EF4444" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Conversion Funnel */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-6">Conversion Funnel</h3>
        <div className="space-y-4">
          {funnelData.map((stage, index) => (
            <div key={stage.stage} className="relative">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-gray-700">{stage.stage}</span>
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-semibold text-gray-900">{stage.count.toLocaleString()}</span>
                  <span className="text-xs text-gray-500">({stage.percentage}%)</span>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-3">
                <div 
                  className="bg-blue-600 h-3 rounded-full transition-all duration-500"
                  style={{ width: `${stage.percentage}%` }}
                />
              </div>
              {index < funnelData.length - 1 && (
                <div className="flex justify-center mt-2">
                  <ArrowDownIcon className="w-4 h-4 text-gray-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Top Pages */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Top Performing Pages</h3>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Page
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Views
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Bounce Rate
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Avg. Time
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {[
                { page: '/dashboard', views: 1234, bounceRate: '12.5%', avgTime: '2m 34s' },
                { page: '/products', views: 987, bounceRate: '18.2%', avgTime: '1m 45s' },
                { page: '/about', views: 756, bounceRate: '25.1%', avgTime: '1m 12s' },
                { page: '/contact', views: 543, bounceRate: '31.4%', avgTime: '45s' },
              ].map((row, index) => (
                <tr key={index}>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                    {row.page}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.views.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.bounceRate}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    {row.avgTime}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      </div>
    </div>
  );
};

export default Analytics;

