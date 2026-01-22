from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Sum, Count, Avg, Max
from .models import Collection, CollectionProduct, FavoriteWarehouse, CollectionItem
from .serializers import CollectionSerializer, CollectionProductSerializer, FavoriteWarehouseSerializer, CollectionItemSerializer
from products.models import Product, ProductSale


class CollectionViewSet(viewsets.ModelViewSet):
    """Collection management"""
    serializer_class = CollectionSerializer

    def get_queryset(self):
        return Collection.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CollectionProductViewSet(viewsets.ModelViewSet):
    """Collection products management"""
    serializer_class = CollectionProductSerializer

    def get_queryset(self):
        return CollectionProduct.objects.filter(collection__user=self.request.user)


class FavoriteWarehouseViewSet(viewsets.ModelViewSet):
    """Favorite warehouses management"""
    serializer_class = FavoriteWarehouseSerializer

    def get_queryset(self):
        return FavoriteWarehouse.objects.filter(user=self.request.user)

    def perform_create(self, serializer):
        serializer.save(user=self.request.user)


class CollectionItemViewSet(viewsets.ModelViewSet):
    """Collection items management"""
    serializer_class = CollectionItemSerializer

    def get_queryset(self):
        return CollectionItem.objects.filter(collection__user=self.request.user)


class DashboardStatsViewSet(viewsets.ViewSet):
    """Dashboard statistics - calculated from existing data"""
    
    @action(detail=False, methods=['get'])
    def current(self, request):
        """Get current dashboard statistics"""
        user = request.user
        products = Product.objects.filter(user=user)
        
        # Calculate statistics
        total_products = products.count()
        total_stock = products.aggregate(total=Sum('stock_total'))['total'] or 0
        total_plan = products.aggregate(total=Sum('plan'))['total'] or 0
        total_brands = products.values('brand').distinct().count()
        
        # Calculate total revenue from sales
        total_revenue = ProductSale.objects.filter(
            product__in=products
        ).aggregate(total=Sum('sum'))['total'] or 0
        
        stats = {
            'total_products': total_products,
            'total_stock': total_stock,
            'total_plan': total_plan,
            'total_brands': total_brands,
            'total_revenue': total_revenue,
            'last_updated': products.aggregate(last=Max('updated_at'))['last'] if products.exists() else None
        }
        
        return Response(stats)