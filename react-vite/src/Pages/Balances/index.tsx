import { 
  ExclamationTriangleIcon, 
  ClockIcon, 
  ChartBarIcon,
  MagnifyingGlassIcon
} from '@heroicons/react/24/outline';

const Balances = () => {
  return (
    <div className="flex-1 bg-white max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Остатки</h1>
            <p className="text-gray-500">Управление остатками товаров на складах</p>
          </div>
        </div>
      </div>

      {/* Filters Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="space-y-4">
          {/* Filters Title */}
          <h2 className="text-lg font-bold text-gray-900">Фильтры</h2>
          
          {/* Filter Components */}
          <div className="flex flex-wrap items-center gap-6">
            {/* Search Filter */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Поиск</label>
              <input
                type="text"
                placeholder="Поиск по артикулу или названию"
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent min-w-64"
              />
            </div>

            {/* Warehouse Filter */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Склад</label>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent min-w-40">
                <option>Все склады</option>
                <option>Москва</option>
                <option>СПб</option>
                <option>Казань</option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Категория</label>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent min-w-40">
                <option>Все категории</option>
                <option>Одежда</option>
                <option>Обувь</option>
                <option>Аксессуары</option>
              </select>
            </div>

            {/* Stock Level Filter */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-gray-700">Уровень остатков</label>
              <select className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent min-w-40">
                <option>Все уровни</option>
                <option>Критический уровень</option>
                <option>Требует внимания</option>
                <option>Нормальный уровень</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Cards Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Critical Level Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Критический уровень</p>
                <p className="text-3xl font-bold text-gray-900">3</p>
              </div>
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center">
                <ExclamationTriangleIcon className="w-6 h-6 text-red-600" />
              </div>
            </div>
          </div>

          {/* Requires Attention Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Требует внимания</p>
                <p className="text-3xl font-bold text-gray-900">7</p>
              </div>
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                <ClockIcon className="w-6 h-6 text-orange-600" />
              </div>
            </div>
          </div>

          {/* Normal Level Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Нормальный уровень</p>
                <p className="text-3xl font-bold text-gray-900">25</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <ChartBarIcon className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          {/* Total Stock Card */}
          <div className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-500 mb-2">Общий остаток (шт)</p>
                <p className="text-3xl font-bold text-gray-900">920</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Table Section */}
      <div className="p-8">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Товары на складах</h2>
        
        <div className="bg-white border border-gray-200 rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Статус</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Фото</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Артикул WB</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Артикул поставщика</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Название</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Категория</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Общий остаток</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">По складам</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Оборачиваемость (дн)</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ср. продажи/день</th>
                  <th className="px-6 py-4 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Дней до окончания</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {/* Row 1 - Summer Dress */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Норма
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">12873645</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">A-SKU-001</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Платье летнее</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Одежда</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">320 шт</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="space-y-1">
                      <div className="text-green-600">Москва: 180 шт</div>
                      <div className="text-green-600">СПб: 90 шт</div>
                      <div className="text-red-600">Казань: 50 шт</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">15</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">12 шт</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      27 дн
                    </span>
                  </td>
                </tr>

                {/* Row 2 - Sports Sneakers */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <ExclamationTriangleIcon className="w-4 h-4 text-red-500 mr-1" />
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                        Критично
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">99812344</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">B-SKU-014</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Кроссовки спортивные</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Обувь</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">60 шт</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="space-y-1">
                      <div className="text-red-600">Москва: 15 шт</div>
                      <div className="text-red-600">СПб: 25 шт</div>
                      <div className="text-red-600">Казань: 20 шт</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">8</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">8 шт</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                      7 дн
                    </span>
                  </td>
                </tr>

                {/* Row 3 - Basic T-shirt */}
                <tr className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      Норма
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-10 h-10 bg-gray-200 rounded-lg"></div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">77651230</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-mono text-gray-900">C-SKU-077</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">Футболка базовая</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">Одежда</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">540 шт</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    <div className="space-y-1">
                      <div className="text-green-600">Москва: 200 шт</div>
                      <div className="text-green-600">СПб: 170 шт</div>
                      <div className="text-green-600">Казань: 170 шт</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">22</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">25 шт</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                      22 дн
                    </span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Balances;
