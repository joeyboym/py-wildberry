from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.pagination import PageNumberPagination
from django_filters.rest_framework import DjangoFilterBackend
from django.db.models import Count, Sum, Q
from .models import Product, ProductCharacteristic, ProductStockByWarehouse, ProductDetail, ProductSale, ProductSalesReport, Warehouse
from .serializers import (
    ProductSerializer, ProductListSerializer, ProductStatsSerializer,
    ProductCharacteristicSerializer, ProductStockByWarehouseSerializer,
    ProductDetailSerializer, ProductSaleSerializer, ProductSalesReportSerializer,
    WarehouseSerializer, ProductDashboardSerializer
)


class DashboardPagination(PageNumberPagination):
    """Custom pagination for dashboard products"""
    page_size = 20
    page_size_query_param = 'page_size'
    max_page_size = 100


class ProductViewSet(viewsets.ModelViewSet):
    """Product management"""
    serializer_class = ProductSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ['brand', 'color', 'season', 'material', 'token']
    search_fields = ['subject', 'seller_article', 'wb_article', 'brand']
    ordering_fields = ['created_at', 'updated_at', 'price', 'rating', 'stock_total']
    ordering = ['-created_at']

    def get_queryset(self):
        return Product.objects.filter(user=self.request.user)

    def get_serializer_class(self):
        if self.action == 'list':
            return ProductListSerializer
        return ProductSerializer

    @action(detail=False, methods=['get'])
    def stats(self, request):
        """Get product statistics for dashboard"""
        products = self.get_queryset()
        
        stats = {
            'total_products': products.count(),
            'total_stock': products.aggregate(total=Sum('stock_total'))['total'] or 0,
            'total_plan': products.aggregate(total=Sum('plan'))['total'] or 0,
            'total_brands': products.values('brand').distinct().count(),
            'total_revenue': 0,  # Will be calculated from sales data
            'brands': list(products.values_list('brand', flat=True).distinct()),
            'top_products': products.order_by('-rating')[:10]
        }
        
        # Calculate total revenue from sales
        total_revenue = ProductSale.objects.filter(
            product__in=products
        ).aggregate(total=Sum('sum'))['total'] or 0
        stats['total_revenue'] = total_revenue
        
        serializer = ProductStatsSerializer(stats)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def details(self, request, pk=None):
        """Get detailed product information"""
        product = self.get_object()
        details = product.details.first()
        if details:
            return Response({'details': details.details_json})
        return Response({'details': None})

    @action(detail=True, methods=['get'])
    def sales(self, request, pk=None):
        """Get product sales data"""
        product = self.get_object()
        date_from = request.query_params.get('date_from')
        date_to = request.query_params.get('date_to')
        
        sales = product.sales.all()
        if date_from:
            sales = sales.filter(date__date__gte=date_from)
        if date_to:
            sales = sales.filter(date__date__lte=date_to)
            
        serializer = ProductSaleSerializer(sales, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def stocks(self, request, pk=None):
        """Get product stock information"""
        product = self.get_object()
        stocks = product.stocks_by_warehouse.all()
        serializer = ProductStockByWarehouseSerializer(stocks, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['get'])
    def movements(self, request, pk=None):
        """Get product movements data"""
        product = self.get_object()
        # This would typically come from a movements model
        # For now, return empty data
        return Response({'movements': []})

    @action(detail=False, methods=['get'])
    def dashboard(self, request):
        """Get products data formatted for dashboard display with pagination"""
        products = self.get_queryset()
        
        # Optimize queries by prefetching related data
        products = products.prefetch_related(
            'stocks_by_warehouse',
            'sales'
        )
        
        # Apply filters if provided
        brand = request.query_params.get('brand')
        if brand:
            products = products.filter(brand__icontains=brand)
        
        search = request.query_params.get('search')
        if search:
            products = products.filter(
                Q(subject__icontains=search) | 
                Q(seller_article__icontains=search) |
                Q(brand__icontains=search)
            )
        
        # Apply ordering
        ordering = request.query_params.get('ordering', '-created_at')
        products = products.order_by(ordering)
        
        # Apply pagination
        paginator = DashboardPagination()
        page = paginator.paginate_queryset(products, request)
        
        if page is not None:
            serializer = ProductDashboardSerializer(page, many=True)
            return paginator.get_paginated_response(serializer.data)
        
        # Fallback if pagination is not used
        serializer = ProductDashboardSerializer(products, many=True)
        return Response(serializer.data)


class WarehouseViewSet(viewsets.ModelViewSet):
    """Warehouse management"""
    queryset = Warehouse.objects.all()
    serializer_class = WarehouseSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter]
    filterset_fields = ['city', 'cargo_type', 'delivery_type', 'selected']
    search_fields = ['name', 'city', 'address']

    @action(detail=False, methods=['post'])
    def toggle_selection(self, request):
        """Toggle warehouse selection"""
        warehouse_id = request.data.get('warehouse_id')
        try:
            warehouse = Warehouse.objects.get(id=warehouse_id)
            warehouse.selected = not warehouse.selected
            warehouse.save()
            return Response({'selected': warehouse.selected})
        except Warehouse.DoesNotExist:
            return Response({'error': 'Склад не найден'}, status=status.HTTP_404_NOT_FOUND)


class ProductCharacteristicViewSet(viewsets.ModelViewSet):
    """Product characteristics management"""
    serializer_class = ProductCharacteristicSerializer

    def get_queryset(self):
        return ProductCharacteristic.objects.filter(product__user=self.request.user)

    def perform_create(self, serializer):
        product_id = self.request.data.get('product_id')
        product = Product.objects.get(id=product_id, user=self.request.user)
        serializer.save(product=product)


class ProductStockByWarehouseViewSet(viewsets.ModelViewSet):
    """Product stock by warehouse management"""
    serializer_class = ProductStockByWarehouseSerializer

    def get_queryset(self):
        return ProductStockByWarehouse.objects.filter(product__user=self.request.user)


class ProductSalesReportViewSet(viewsets.ModelViewSet):
    """Product sales reports management"""
    serializer_class = ProductSalesReportSerializer

    def get_queryset(self):
        return ProductSalesReport.objects.filter(product__user=self.request.user)