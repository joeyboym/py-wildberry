# WB Analytics - Django Backend

Django REST API backend for Wildberries analytics application.

## Setup

1. Create and activate virtual environment:
```bash
python -m venv venv
# Windows
.\venv\Scripts\activate
# Linux/Mac
source venv/bin/activate
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

4. Migrate existing data (optional):
```bash
python migrate_data.py
```

5. Create superuser:
```bash
python manage.py createsuperuser
```

6. Run development server:
```bash
python manage.py runserver
```

## Management Commands

### Update Stock Totals
Update the `stock_total` field for all products based on warehouse stock data:
```bash
python manage.py update_stock_totals
```

Options:
- `--dry-run` - Preview changes without applying them

## API Endpoints

### Authentication
- `POST /api/auth/login/` - User login
- `POST /api/auth/register/` - User registration
- `GET /api/auth/profile/` - Get user profile
- `PUT /api/auth/profile/update/` - Update user profile
- `POST /api/auth/refresh/` - Refresh JWT token

### Products
- `GET /api/products/products/` - List products (with pagination, search, filtering)
- `POST /api/products/products/` - Create product
- `GET /api/products/products/{id}/` - Get product details
- `PUT /api/products/products/{id}/` - Update product
- `DELETE /api/products/products/{id}/` - Delete product
- `GET /api/products/products/stats/` - Get product statistics
- `GET /api/products/products/{id}/sales/` - Get product sales
- `GET /api/products/products/{id}/stocks/` - Get product stocks
- `GET /api/products/dashboard/` - Get products for dashboard (with infinite scroll support)

#### Dashboard Endpoint Parameters
- `page` - Page number (default: 1)
- `page_size` - Items per page (default: 20, max: 100)
- `search` - Search term for product name, seller article, or brand
- `brand` - Filter by brand name
- `ordering` - Sort order (default: '-created_at')

### Analytics
- `GET /api/analytics/dashboard/current/` - Get dashboard statistics
- `POST /api/analytics/price-uploads/` - Upload price file
- `GET /api/analytics/price-uploads/history/` - Get upload history

### Warehouses
- `GET /api/products/warehouses/` - List warehouses
- `POST /api/products/warehouses/toggle_selection/` - Toggle warehouse selection

## Database

The application uses a SQLite database (`wb_data.db`) located in the backend directory. This database contains all the data migrated from the original Flask application.

## Features

- JWT Authentication
- Product management with infinite scroll support
- Warehouse management
- Sales analytics
- Price upload functionality
- Dashboard statistics
- CORS support for React frontend
- Automatic stock calculation from warehouse data
- Pagination with customizable page sizes
- Search and filtering capabilities
- Timezone-aware datetime handling

## Recent Updates

### Stock Calculation System
- **Automatic stock_total calculation**: The `stock_total` field is now automatically calculated from warehouse stock data
- **Real-time updates**: Stock totals update automatically when warehouse stocks change
- **Management command**: Use `python manage.py update_stock_totals` to update existing products

### Infinite Scroll API
- **Pagination support**: Dashboard endpoint supports pagination with configurable page sizes
- **Search integration**: Real-time search with debouncing
- **Filtering**: Support for brand and other parameter filtering
- **Performance optimized**: Efficient data loading with proper state management

### Data Models
- **ProductStockByWarehouse**: Stores stock data by warehouse and size variants
- **Automatic aggregation**: Stock totals are calculated from warehouse data
- **Signal handlers**: Automatic updates when stock data changes


