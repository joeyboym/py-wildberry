import { EyeIcon, ChevronDownIcon } from '@heroicons/react/24/outline';
import { useState, useEffect, useRef } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { productsAPI } from '../../services/api';
import { usePaginatedData } from '../../Hooks/usePaginatedData';
import { useInfiniteScroll } from '../../Hooks/useInfiniteScroll';

// Product interface
interface Product {
  id: string;
  name: string;
  image: string;
  sellerPrice: number;
  markup: number;
  stock: number;
  sppDiscount: number;
  rating: number;
  turnover: number;
  customerPrice: number;
  sizes: string;
  sizeVariants: Array<{
    size: number;
    stock1: number;
    price1: number;
    stock2: number;
    price2: number;
  }>;
}

// Mock data fallback
const mockProducts: Product[] = [
  {
    id: '1',
    name: 'White T-shirt',
    image: '/tshirt1-GxrFcroL.jpg',
    sellerPrice: 1990,
    markup: 4.2,
    stock: 320,
    sppDiscount: 10,
    rating: 4.7,
    turnover: 15,
    customerPrice: 1790,
    sizes: '32, 33, 25, 26, 27, 28, 29, 30, 31, 36, 34, 35',
    sizeVariants: [
      { size: 47, stock1: 125, price1: 224, stock2: 112, price2: 201 },
      { size: 48, stock1: 138, price1: 247, stock2: 124, price2: 222 },
      { size: 49, stock1: 152, price1: 272, stock2: 136, price2: 245 },
      { size: 50, stock1: 165, price1: 295, stock2: 148, price2: 266 },
      { size: 51, stock1: 143, price1: 256, stock2: 128, price2: 231 }
    ]
  },
  {
    id: '2',
    name: 'Black T-shirt',
    image: '/tshirt2-CsNdOks_.jpg',
    sellerPrice: 2190,
    markup: 3.8,
    stock: 280,
    sppDiscount: 8,
    rating: 4.5,
    turnover: 12,
    customerPrice: 2015,
    sizes: 'S-L',
    sizeVariants: [
      { size: 47, stock1: 98, price1: 197, stock2: 87, price2: 175 },
      { size: 48, stock1: 112, price1: 224, stock2: 95, price2: 190 },
      { size: 49, stock1: 125, price1: 250, stock2: 108, price2: 216 },
      { size: 50, stock1: 138, price1: 276, stock2: 118, price2: 236 },
      { size: 51, stock1: 120, price1: 240, stock2: 102, price2: 204 }
    ]
  }
];

const Dashboard = () => {
  const { user, loading: authLoading } = useAuth();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [usingMockData, setUsingMockData] = useState(false);

  // Use paginated data hook
  const {
    data: products,
    isLoading,
    isLoadingMore,
    error,
    hasNextPage,
    totalCount,
    loadMore,
    refresh,
    updateParams,
  } = usePaginatedData<Product>({
    fetchFunction: async (page, params) => {
      try {
        const response = await productsAPI.getDashboardProducts({
          page,
          search: params.search,
          brand: params.brand,
          ordering: params.ordering || '-created_at',
        });
        return response.data;
      } catch (apiError) {
        console.warn('API request failed, using mock data:', apiError);
        setUsingMockData(true);
        // Return mock data in paginated format
        const startIndex = (page - 1) * 20;
        const endIndex = startIndex + 20;
        const paginatedMockData = mockProducts.slice(startIndex, endIndex);
        return {
          results: paginatedMockData,
          count: mockProducts.length,
          next: endIndex < mockProducts.length ? 'next' : null,
          previous: page > 1 ? 'previous' : null,
        };
      }
    },
    initialParams: {
      search: '',
      brand: '',
      ordering: '-created_at',
    },
    pageSize: 20,
  });

  // Set up infinite scroll - pass loadMore function directly
  // Only enable infinite scroll when not loading initial data and not updating parameters
  const { sentinelRef } = useInfiniteScroll({
    hasNextPage,
    isLoading: isLoading || isLoadingMore,
    threshold: 200,
    loadMore: loadMore, // Pass the actual loadMore function
  });

  // Debounce search term to prevent excessive API calls
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState(searchTerm);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearchTerm(searchTerm);
    }, 500); // 500ms debounce

    return () => clearTimeout(timer);
  }, [searchTerm]);

  // Update search and filter parameters with debounced search
  useEffect(() => {
    if (!authLoading && user) {
      updateParams({
        search: debouncedSearchTerm,
        brand: selectedBrand,
        ordering: '-created_at',
      });
    }
  }, [debouncedSearchTerm, selectedBrand, authLoading, user, updateParams]);

  // Show loading while auth is being checked
  if (authLoading) {
    return (
      <div className="flex-1 bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Проверка авторизации...</p>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!user) {
    return (
      <div className="flex-1 bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">🔒</div>
          <p className="text-gray-600 mb-4">Необходима авторизация для доступа к дашборду</p>
          <button 
            onClick={() => window.location.href = '/login'} 
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Войти в систему
          </button>
        </div>
      </div>
    );
  }

  if (isLoading && products.length === 0) {
    return (
      <div className="flex-1 bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Загрузка товаров...</p>
        </div>
      </div>
    );
  }

  if (error && products.length === 0) {
    return (
      <div className="flex-1 bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="text-red-500 text-xl mb-4">⚠️</div>
          <p className="text-gray-600 mb-4">Ошибка загрузки товаров: {error}</p>
          <button 
            onClick={refresh} 
            className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
          >
            Попробовать снова
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white">
      {/* Page Header Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Дашборд товаров</h1>
            <p className="text-gray-500">
              Управление товарами и анализ продаж
              {totalCount > 0 && (
                <span className="ml-2 text-sm">
                  ({products.length} из {totalCount} товаров)
                </span>
              )}
              {searchTerm !== debouncedSearchTerm && (
                <span className="ml-2 text-sm text-blue-600">
                  (обновление поиска...)
                </span>
              )}
            </p>
          </div>
          <button className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors">
            Добавить товар
          </button>
        </div>
      </div>

      {/* Mock Data Warning Banner */}
      {usingMockData && (
        <div className="bg-yellow-50 border-l-4 border-yellow-400 p-4 mx-8 mt-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-yellow-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <p className="text-sm text-yellow-700">
                <strong>Режим разработки:</strong> API недоступен, используются тестовые данные. 
                Авторизованный пользователь: <strong>{user.username}</strong>
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Search and Filters Section */}
      <div className="p-8 border-b border-gray-200">
        <div className="flex flex-col space-y-4">
          {/* Search and Filter Row */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex-1 min-w-64">
              <input
                type="text"
                placeholder="Поиск товаров..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <div className="flex gap-3">
              <select 
                value={selectedBrand}
                onChange={(e) => setSelectedBrand(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Бренд</option>
                {/* Add brand options dynamically from API */}
              </select>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Категория</option>
                {/* Add category options dynamically from API */}
              </select>
              <select 
                value={selectedTag}
                onChange={(e) => setSelectedTag(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              >
                <option value="">Тег</option>
                {/* Add tag options dynamically from API */}
              </select>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-2">
            <button className="bg-purple-600 text-white px-4 py-2 rounded-lg font-medium">
              Все товары
            </button>
            <button className="bg-white text-gray-600 px-4 py-2 rounded-lg font-medium border border-gray-300 hover:bg-gray-50">
              Коллекции
            </button>
          </div>
        </div>
      </div>

      {/* Product Cards Section */}
      <div className="p-8 space-y-6">
        {products.length === 0 && !isLoading ? (
          <div className="text-center py-12">
            <div className="text-gray-400 text-xl mb-4">📦</div>
            <p className="text-gray-600 mb-4">
              {searchTerm || selectedBrand || selectedCategory || selectedTag 
                ? 'Товары не найдены по заданным критериям' 
                : 'Товары не найдены'
              }
            </p>
            {(searchTerm || selectedBrand || selectedCategory || selectedTag) && (
              <button 
                onClick={() => {
                  setSearchTerm('');
                  setSelectedBrand('');
                  setSelectedCategory('');
                  setSelectedTag('');
                }}
                className="bg-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-purple-700 transition-colors"
              >
                Сбросить фильтры
              </button>
            )}
          </div>
        ) : (
          <>
            {products.map((product) => (
            <div key={product.id} className="bg-white border border-gray-200 rounded-xl p-6 shadow-sm">
              <div className="flex flex-col lg:flex-row gap-6">
                {/* Left Panel - Product Image and Info Grid */}
                <div className="flex flex-col sm:flex-row gap-4 lg:w-[768px] lg:flex-shrink-0">
                  {/* Product Image */}
                  <div className="w-full sm:w-32 h-32 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                    <img 
                      src={product.image} 
                      alt={product.name} 
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* 3x3 Information Grid */}
                  <div className="flex-1">
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mb-4">
                      {/* Row 1 */}
                      <div className="bg-gray-50 rounded-lg p-3 flex flex-col justify-center min-h-[80px]">
                        <div className="text-xs text-gray-500 mb-1">Цена продавца</div>
                        <div className="text-sm font-bold text-black">{product.sellerPrice} ₽</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 flex flex-col justify-center min-h-[80px]">
                        <div className="text-xs text-gray-500 mb-1">Наценка</div>
                        <div className="text-sm font-medium text-blue-600">×{product.markup}</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 flex flex-col justify-center min-h-[80px]">
                        <div className="text-xs text-gray-500 mb-1">Остаток</div>
                        <div className="text-sm font-bold text-black flex items-center">
                          {product.stock} шт
                          <ChevronDownIcon className="w-3 h-3 ml-1 text-gray-400" />
                        </div>
                      </div>

                      {/* Row 2 */}
                      <div className="bg-gray-50 rounded-lg p-3 flex flex-col justify-center min-h-[80px]">
                        <div className="text-xs text-gray-500 mb-1">Скидка СПП</div>
                        <div className="text-sm font-medium text-red-600">{product.sppDiscount}%</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 flex flex-col justify-center min-h-[80px]">
                        <div className="text-xs text-gray-500 mb-1">Рейтинг</div>
                        <div className="text-sm font-medium text-orange-600 flex items-center">
                          ⭐ {product.rating}
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 flex flex-col justify-center min-h-[80px]">
                        <div className="text-xs text-gray-500 mb-1">Обор-ть</div>
                        <div className="text-sm font-medium text-blue-600">{product.turnover} дн</div>
                      </div>

                      {/* Row 3 */}
                      <div className="bg-gray-50 rounded-lg p-3 flex flex-col justify-center min-h-[80px]">
                        <div className="text-xs text-gray-500 mb-1">Цена клиента</div>
                        <div className="text-sm font-bold text-green-600">{product.customerPrice} ₽</div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 flex flex-col justify-center min-h-[80px]">
                        <div className="text-xs text-gray-500 mb-1">Размер</div>
                        <div className="text-sm font-medium text-purple-600">
                          {(() => {
                            const sizesArray = product.sizes.split(', ').filter(size => size.trim());
                            if (sizesArray.length > 6) {
                              return sizesArray.slice(0, 5).join(', ') + '...';
                            }
                            return product.sizes;
                          })()}
                        </div>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-3 flex items-center justify-center min-h-[80px]">
                        <EyeIcon className="w-4 h-4 text-gray-600" />
                      </div>
                    </div>

                    <button className="bg-gray-100 hover:bg-gray-200 text-black text-sm font-medium py-3 rounded-lg transition-colors w-full">
                      Показать аналитику
                    </button>
                  </div>
                </div>

                {/* Right Panel - Size Cards */}
                <div className="w-full lg:w-auto lg:min-w-0 lg:max-w-[720px]">
                  {/* Size Cards - Exactly 6 visible */}
                  <div className="relative">
                    <div className="flex gap-4 overflow-x-auto pb-2 max-w-full" style={{ scrollbarWidth: 'thin', scrollbarColor: '#cbd5e1 #f1f5f9' }}>
                      {product.sizeVariants && product.sizeVariants.length > 0 ? (
                        product.sizeVariants.map((variant) => (
                          <div key={variant.size} className="flex-shrink-0 w-32 bg-white border border-gray-200 rounded-lg p-3">
                            <div className="flex items-center justify-between mb-3">
                              <span className="font-medium text-gray-900 text-sm">{variant.size}</span>
                              <ChevronDownIcon className="w-3 h-3 text-gray-400" />
                            </div>
                            <div className="space-y-2">
                              <div className="text-xs text-gray-600">{variant.stock1} шт</div>
                              <div className="text-xs text-gray-600">{variant.price1}k ₽</div>
                              <div className="text-xs text-gray-600">{variant.stock2} шт</div>
                              <div className="text-xs text-gray-600">{variant.price2}k ₽</div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="flex-1 text-center text-gray-500 py-4">
                          Размеры не указаны
                        </div>
                      )}
                    </div>
                    {/* Scroll indicator - only show if more than 6 sizes */}
                    {product.sizeVariants && product.sizeVariants.length > 6 && (
                      <div className="hidden lg:block absolute right-0 top-1/2 transform -translate-y-1/2 bg-white shadow-lg rounded-full p-1">
                        <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {/* Infinite Scroll Sentinel */}
          <div ref={sentinelRef} className="h-4" />

          {/* Loading More Indicator */}
          {isLoadingMore && (
            <div className="flex justify-center py-8">
              <div className="flex items-center space-x-2 text-gray-600">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-purple-600"></div>
                <span>Загрузка дополнительных товаров...</span>
              </div>
            </div>
          )}

          {/* End of Results Indicator */}
          {!hasNextPage && products.length > 0 && (
            <div className="text-center py-8 text-gray-500">
              <p>Все товары загружены ({totalCount} из {totalCount})</p>
            </div>
          )}
          </>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

