import { 
  ChartBarIcon, 
  ArrowTrendingUpIcon, 
  CurrencyDollarIcon, 
  TableCellsIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

const Finance = () => {
  return (
    <div className="flex-1 bg-white">
      {/* Header Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Финансы</h1>
            <p className="text-gray-500">Доходы, расходы и анализ unit-экономики</p>
          </div>
        </div>
      </div>

      {/* Key Metrics Cards */}
      <div className="p-8 border-b border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Total Revenue Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Общая выручка</h3>
              <ArrowTrendingUpIcon className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">₽2,847,290</div>
            <div className="text-sm text-green-600 font-medium">+12.5% к пред. месяцу</div>
          </div>

          {/* Expenses Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Расходы</h3>
              <ArrowTrendingUpIcon className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">₽1,523,450</div>
            <div className="text-sm text-green-600 font-medium">+8.7% к пред. месяцу</div>
          </div>

          {/* Net Profit Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Чистая прибыль</h3>
              <CurrencyDollarIcon className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">₽1,323,840</div>
            <div className="text-sm text-green-600 font-medium">+18.2% к пред. месяцу</div>
          </div>

          {/* Average Margin Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-sm font-medium text-gray-500">Средняя маржа</h3>
              <TableCellsIcon className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl font-bold text-gray-900 mb-2">46.5%</div>
            <div className="text-sm text-green-600 font-medium">+2.1% к пред. месяцу</div>
          </div>
        </div>
      </div>

      {/* Charts and Analysis Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex gap-6">
          {/* Left Menu Panel */}
          <div className="w-[468px] flex-shrink-0">
            <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm h-full">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Финансовые показатели</h3>
              <div className="space-y-4">
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">Рентабельность</div>
                  <div className="text-lg font-bold text-green-600">46.5%</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">ROI</div>
                  <div className="text-lg font-bold text-blue-600">2.8x</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">Средний чек</div>
                  <div className="text-lg font-bold text-purple-600">₽2,150</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">Конверсия</div>
                  <div className="text-lg font-bold text-orange-600">3.2%</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">LTV</div>
                  <div className="text-lg font-bold text-indigo-600">₽8,750</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">CAC</div>
                  <div className="text-lg font-bold text-red-600">₽1,240</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">Payback</div>
                  <div className="text-lg font-bold text-teal-600">45 дн</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="text-xs text-gray-500 mb-1">Маржинальность</div>
                  <div className="text-lg font-bold text-pink-600">38.2%</div>
                </div>
                <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-center">
                  <EyeIcon className="w-6 h-6 text-gray-400" />
                </div>
              </div>
              <button className="w-full bg-gray-100 hover:bg-gray-200 text-black text-sm font-medium py-3 rounded-lg transition-colors mt-4">
                Детальная аналитика
              </button>
            </div>
          </div>

          {/* Right Content Area */}
          <div className="flex-1">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Revenue and Profit Dynamics Chart */}
              <div className="lg:col-span-2 bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Динамика выручки и прибыли</h3>
              <ArrowTrendingUpIcon className="w-5 h-5 text-gray-400" />
            </div>
            <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
              <div className="text-center">
                <EyeIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">График доходов</p>
                <p className="text-gray-500">За последние 3 месяца</p>
              </div>
            </div>
          </div>

          {/* Expense Structure */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-semibold text-gray-900">Структура расходов</h3>
              <div className="w-5 h-5 text-gray-400">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/>
                  <path d="M2 17l10 5 10-5"/>
                  <path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Реклама</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">₽284,729</div>
                  <div className="text-xs text-gray-500">18.7%</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Себестоимость товаров</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">₽854,350</div>
                  <div className="text-xs text-gray-500">56.1%</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Комиссия WB</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">₽170,836</div>
                  <div className="text-xs text-gray-500">11.2%</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Логистика</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">₽91,265</div>
                  <div className="text-xs text-gray-500">6%</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-600 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Упаковка</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">₽45,634</div>
                  <div className="text-xs text-gray-500">3%</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-3 h-3 bg-gray-300 rounded-full mr-3"></div>
                  <span className="text-sm text-gray-700">Прочие расходы</span>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium text-gray-900">₽76,636</div>
                  <div className="text-xs text-gray-500">5%</div>
                </div>
              </div>
            </div>
          </div>
            </div>
          </div>
        </div>
      </div>

      {/* Unit Economics Table */}
      <div className="p-8">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Unit-экономика по товарам</h3>
          <TableCellsIcon className="w-5 h-5 text-gray-400" />
        </div>
        
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">SKU / Товар</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Цена</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Себестоимость</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Комиссия WB</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Реклама</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Логистика</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Упаковка</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Прибыль</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Маржа</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {/* Winter Jacket Row */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-mono text-gray-900">WB12345</div>
                      <div className="text-sm text-gray-500">Куртка зимняя</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽4,590</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽2,800</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽689</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽92</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽45</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽15</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">₽949</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">20.7%</td>
                </tr>

                {/* Classic Jeans Row */}
                <tr className="hover:bg-gray-50 bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-mono text-gray-900">WB12346</div>
                      <div className="text-sm text-gray-500">Джинсы классик</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽3,200</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽1,900</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽480</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽64</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽32</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽12</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">₽712</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">22.3%</td>
                </tr>

                {/* Basic T-shirt Row */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div>
                      <div className="text-sm font-mono text-gray-900">WB12347</div>
                      <div className="text-sm text-gray-500">Футболка базовая</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽890</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽420</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽134</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽18</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽15</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₽8</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">₽295</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-green-600">33.1%</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Finance;
