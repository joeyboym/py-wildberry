import { useState } from 'react';
import { 
  CalendarIcon, 
  ChevronDownIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

interface ProductData {
  id: number;
  tags: string[];
  photo: string;
  wbArticle: string;
  supplierArticle: string;
  category: string;
  totalStock: number;
  turnover: string;
  stockChart: number[];
  productPrice: number;
  priceWithSPP: number;
  sppPercent: number;
  priceChart: number[];
  orders: number;
  markup: string;
  avgSalesPerDay: number;
  buyoutPercent: number;
  packageVolume: number;
}

const UnitEconomics = () => {
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');
  const [considerOwnWarehouse, setConsiderOwnWarehouse] = useState(false);
  const [selectedCabinet, setSelectedCabinet] = useState('');
  const [selectedTag, setSelectedTag] = useState('');

  // Sample data matching the design
  const sampleProducts: ProductData[] = [
    {
      id: 1,
      tags: ['Хит', 'Новинка'],
      photo: '',
      wbArticle: '12873645',
      supplierArticle: 'A-SKU-001',
      category: 'Одежда',
      totalStock: 320,
      turnover: '15 дн',
      stockChart: [20, 35, 45, 60, 75],
      productPrice: 1990,
      priceWithSPP: 1790,
      sppPercent: 10,
      priceChart: [1800, 1850, 1900, 1950],
      orders: 145,
      markup: '×4.2',
      avgSalesPerDay: 12,
      buyoutPercent: 85,
      packageVolume: 0.5
    },
    {
      id: 2,
      tags: ['Сезон'],
      photo: '',
      wbArticle: '99812344',
      supplierArticle: 'B-SKU-014',
      category: 'Обувь',
      totalStock: 60,
      turnover: '8 дн',
      stockChart: [15, 25, 35, 45, 55],
      productPrice: 2490,
      priceWithSPP: 2190,
      sppPercent: 12,
      priceChart: [2100, 2200, 2300, 2400],
      orders: 78,
      markup: '×3.8',
      avgSalesPerDay: 8,
      buyoutPercent: 78,
      packageVolume: 1.2
    }
  ];

  const MiniChart = ({ data, color = 'purple' }: { data: number[], color?: string }) => {
    const max = Math.max(...data);
    return (
      <div className="flex items-end space-x-1 h-6">
        {data.map((value, index) => (
          <div
            key={index}
            className={`bg-${color}-500 rounded-sm`}
            style={{
              width: '3px',
              height: `${(value / max) * 20}px`,
              minHeight: '2px'
            }}
          />
        ))}
      </div>
    );
  };

  const Tag = ({ text }: { text: string }) => (
    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-gray-200 text-gray-700">
      {text}
    </span>
  );

  return (
    <div className="flex-1 bg-white max-w-7xl mx-auto">
      {/* Header Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Юнит-экономика</h1>
            <p className="text-gray-500">Анализ unit-экономики товаров</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="p-8">

      {/* Filters Section */}
      <div className="bg-white rounded-lg p-6 mb-6 shadow-sm border border-gray-200">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Фильтры</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Date Range */}
          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600 whitespace-nowrap">Период с</span>
            <div className="relative">
              <input
                type="text"
                placeholder="mm/dd/yyyy"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <CalendarIcon className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <span className="text-sm text-gray-600">по</span>
            <div className="relative">
              <input
                type="text"
                placeholder="mm/dd/yyyy"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <CalendarIcon className="absolute right-3 top-2.5 h-4 w-4 text-gray-400" />
            </div>
          </div>

          {/* Toggle Switch */}
          <div className="flex items-center space-x-3">
            <span className="text-sm text-gray-600">Учитывать собственный склад</span>
            <button
              onClick={() => setConsiderOwnWarehouse(!considerOwnWarehouse)}
              className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                considerOwnWarehouse ? 'bg-purple-600' : 'bg-gray-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                  considerOwnWarehouse ? 'translate-x-6' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          {/* Cabinet Dropdown */}
          <div className="relative">
            <select
              value={selectedCabinet}
              onChange={(e) => setSelectedCabinet(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="">Выберите кабинет</option>
              <option value="cabinet1">Кабинет 1</option>
              <option value="cabinet2">Кабинет 2</option>
            </select>
            <ChevronDownIcon className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>

          {/* Tag Dropdown */}
          <div className="relative">
            <select
              value={selectedTag}
              onChange={(e) => setSelectedTag(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white"
            >
              <option value="">Выберите тег</option>
              <option value="hit">Хит</option>
              <option value="new">Новинка</option>
              <option value="season">Сезон</option>
            </select>
            <ChevronDownIcon className="absolute right-3 top-2.5 h-4 w-4 text-gray-400 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-900 mb-2">2.8%</div>
            <div className="text-sm text-gray-600">CTR</div>
          </div>
        </div>
        
        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
          <div className="text-center">
            <div className="text-4xl font-bold text-gray-900 mb-2">Золотой</div>
            <div className="text-sm text-gray-600">Уровень аккаунта</div>
          </div>
        </div>
      </div>

      {/* Products Table */}
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        <div className="p-6 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Товары</h2>
        </div>
        
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Теги</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Фото</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Артикул WB</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Артикул поставщика</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Категория</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Остаток всего</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Оборачиваемость</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">График остатка</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Цена товара</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Цена с СПП</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">СПП (%)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">График цены</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Заказы (шт)</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Наценка</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Ср. продажи/день</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">% выкупа</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Объём упаковки (л)</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {sampleProducts.map((product) => (
                <tr key={product.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex space-x-1">
                      {product.tags.map((tag, index) => (
                        <Tag key={index} text={tag} />
                      ))}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="w-12 h-12 bg-gray-200 rounded-lg"></div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.wbArticle}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.supplierArticle}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.category}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.totalStock}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.turnover}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <MiniChart data={product.stockChart} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.productPrice.toLocaleString('ru-RU')} ₽
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.priceWithSPP.toLocaleString('ru-RU')} ₽
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.sppPercent}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <MiniChart data={product.priceChart} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.orders}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.markup}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.avgSalesPerDay}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.buyoutPercent}%
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {product.packageVolume}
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

export default UnitEconomics;
