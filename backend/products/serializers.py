from rest_framework import serializers
from .models import Product, ProductCharacteristic, ProductStockByWarehouse, ProductDetail, ProductSale, ProductSalesReport, Warehouse


class WarehouseSerializer(serializers.ModelSerializer):
    class Meta:
        model = Warehouse
        fields = ['id', 'wb_id', 'name', 'city', 'address', 'cargo_type', 'delivery_type', 'selected']


class ProductCharacteristicSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductCharacteristic
        fields = ['id', 'name', 'value']


class ProductStockByWarehouseSerializer(serializers.ModelSerializer):
    warehouse = WarehouseSerializer(read_only=True)
    
    class Meta:
        model = ProductStockByWarehouse
        fields = ['id', 'warehouse', 'stock', 'in_way_to_client', 'in_way_from_client', 
                 'quantity_full', 'supplier_article', 'barcode', 'category', 'subject', 
                 'brand', 'tech_size', 'price', 'discount', 'is_supply', 'is_realization', 
                 'sc_code', 'last_change_date']


class ProductDetailSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductDetail
        fields = ['id', 'details_json']


class ProductSalesReportSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductSalesReport
        fields = ['id', 'report_date', 'orders_count', 'orders_revenue', 'sales_count', 
                 'sales_revenue', 'returns_count', 'returns_revenue', 'created_at', 'updated_at']


class ProductSaleSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductSale
        fields = ['id', 'date', 'quantity', 'sum', 'region', 'source_json']


class ProductSerializer(serializers.ModelSerializer):
    characteristics = ProductCharacteristicSerializer(many=True, read_only=True)
    stocks_by_warehouse = ProductStockByWarehouseSerializer(many=True, read_only=True)
    details = ProductDetailSerializer(many=True, read_only=True)
    sales_reports = ProductSalesReportSerializer(many=True, read_only=True)
    sales = ProductSaleSerializer(many=True, read_only=True)
    
    class Meta:
        model = Product
        fields = [
            'id', 'wb_article', 'token', 'subject', 'seller_article', 'sizes', 'rating',
            'markup', 'price', 'photo', 'stock_total', 'brand', 'color', 'season',
            'material', 'description', 'plan', 'cost_price', 'glue', 'redemption_percent',
            'logistics_coef', 'ad_expense', 'comment', 'base_price', 'discounted_price',
            'club_discounted_price', 'discount', 'club_discount', 'created_at', 'updated_at',
            'characteristics', 'stocks_by_warehouse', 'details', 'sales_reports', 'sales'
        ]
        read_only_fields = ['id', 'created_at', 'updated_at']


class ProductListSerializer(serializers.ModelSerializer):
    """Simplified serializer for product lists"""
    class Meta:
        model = Product
        fields = [
            'id', 'wb_article', 'subject', 'seller_article', 'sizes', 'rating',
            'price', 'photo', 'stock_total', 'brand', 'color', 'season', 'material',
            'plan', 'cost_price', 'created_at', 'updated_at'
        ]


class ProductStatsSerializer(serializers.Serializer):
    """Serializer for product statistics"""
    total_products = serializers.IntegerField()
    total_stock = serializers.IntegerField()
    total_plan = serializers.IntegerField()
    total_brands = serializers.IntegerField()
    total_revenue = serializers.FloatField()
    brands = serializers.ListField(child=serializers.CharField())
    top_products = ProductListSerializer(many=True)


class SizeVariantSerializer(serializers.Serializer):
    """Serializer for size variant data"""
    size = serializers.CharField()
    stock1 = serializers.IntegerField()
    price1 = serializers.FloatField()
    stock2 = serializers.IntegerField()
    price2 = serializers.FloatField()


class ProductDashboardSerializer(serializers.ModelSerializer):
    """Comprehensive serializer for dashboard product display"""
    name = serializers.CharField(source='subject')
    image = serializers.CharField(source='photo')
    sellerPrice = serializers.FloatField(source='price')
    customerPrice = serializers.SerializerMethodField()
    markup = serializers.FloatField()
    stock = serializers.SerializerMethodField()
    sppDiscount = serializers.SerializerMethodField()
    rating = serializers.FloatField()
    turnover = serializers.SerializerMethodField()
    sizes = serializers.CharField()
    sizeVariants = serializers.SerializerMethodField()
    
    class Meta:
        model = Product
        fields = [
            'id', 'name', 'image', 'sellerPrice', 'customerPrice', 'markup', 
            'stock', 'sppDiscount', 'rating', 'turnover', 'sizes', 'sizeVariants'
        ]
    
    def get_stock(self, obj):
        """Get calculated stock total from warehouse stocks"""
        return obj.calculate_stock_total()
    
    def get_customerPrice(self, obj):
        """Calculate customer price after SPP discount"""
        spp_discount = self.get_sppDiscount(obj)
        return obj.price * (1 - spp_discount / 100) if spp_discount > 0 else obj.price
    
    def get_sppDiscount(self, obj):
        """Get SPP discount percentage"""
        # Using the discount field from the model as SPP discount
        return obj.discount
    
    def get_turnover(self, obj):
        """Calculate turnover in days based on recent sales"""
        from django.db.models import Avg
        from django.utils import timezone
        from datetime import timedelta
        
        # Get sales from last 30 days using timezone-aware datetime
        thirty_days_ago = timezone.now() - timedelta(days=30)
        recent_sales = obj.sales.filter(date__gte=thirty_days_ago)
        
        if recent_sales.exists():
            # Calculate average daily sales
            total_quantity = recent_sales.aggregate(total=Avg('quantity'))['total'] or 0
            if total_quantity > 0:
                # Turnover = current stock / average daily sales
                current_stock = obj.calculate_stock_total()
                turnover_days = current_stock / total_quantity
                return round(turnover_days, 1)
        
        return 0  # Default if no sales data
    
    def get_sizeVariants(self, obj):
        """Get size-specific stock and price data"""
        from django.db.models import Sum
        
        # Parse sizes from the comma-separated string
        if not obj.sizes:
            return []
        
        size_list = [size.strip() for size in obj.sizes.split(',') if size.strip()]
        size_variants = []
        
        for size in size_list:
            # Get stock data for this size from warehouse stocks
            size_stocks = obj.stocks_by_warehouse.filter(tech_size=size)
            
            # Aggregate stock quantities
            total_stock = size_stocks.aggregate(total=Sum('stock'))['total'] or 0
            total_in_way = size_stocks.aggregate(total=Sum('in_way_to_client'))['total'] or 0
            
            # Calculate prices (using the product price with some variation)
            base_price = obj.price
            price1 = base_price * 1.1  # 10% markup
            price2 = base_price * 0.9  # 10% discount
            
            # Split stock between two price points (roughly 90%/10% split)
            stock1 = int(total_stock * 0.9)
            stock2 = total_stock - stock1
            
            size_variants.append({
                'size': size,
                'stock1': stock1,
                'price1': round(price1, 0),
                'stock2': stock2,
                'price2': round(price2, 0)
            })
        
        return size_variants


