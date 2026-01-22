from django.contrib import admin
from .models import (
    Product, ProductCharacteristic, ProductStockByWarehouse, 
    ProductDetail, ProductSale, ProductSalesReport, Warehouse
)


@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ['subject', 'wb_article', 'brand', 'price', 'stock_total', 'user', 'created_at']
    list_filter = ['brand', 'user', 'created_at']
    search_fields = ['subject', 'wb_article', 'seller_article', 'brand']
    ordering = ['-created_at']
    raw_id_fields = ['user']


@admin.register(Warehouse)
class WarehouseAdmin(admin.ModelAdmin):
    list_display = ['name', 'city', 'cargo_type', 'selected']
    list_filter = ['city', 'cargo_type', 'selected']
    search_fields = ['name', 'city', 'address']


@admin.register(ProductCharacteristic)
class ProductCharacteristicAdmin(admin.ModelAdmin):
    list_display = ['product', 'name', 'value']
    list_filter = ['product__brand']
    search_fields = ['name', 'value', 'product__subject']


@admin.register(ProductStockByWarehouse)
class ProductStockByWarehouseAdmin(admin.ModelAdmin):
    list_display = ['product', 'warehouse', 'stock', 'price']
    list_filter = ['warehouse', 'is_supply', 'is_realization']
    search_fields = ['product__subject', 'warehouse__name']


@admin.register(ProductDetail)
class ProductDetailAdmin(admin.ModelAdmin):
    list_display = ['product']
    search_fields = ['product__subject']


@admin.register(ProductSale)
class ProductSaleAdmin(admin.ModelAdmin):
    list_display = ['product', 'date', 'quantity', 'sum', 'region']
    list_filter = ['date', 'region']
    search_fields = ['product__subject', 'region']
    date_hierarchy = 'date'


@admin.register(ProductSalesReport)
class ProductSalesReportAdmin(admin.ModelAdmin):
    list_display = ['product', 'report_date', 'orders_count', 'sales_count', 'sales_revenue']
    list_filter = ['report_date']
    search_fields = ['product__subject']
    date_hierarchy = 'report_date'