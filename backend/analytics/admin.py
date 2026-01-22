from django.contrib import admin
from .models import Collection, CollectionProduct, FavoriteWarehouse, CollectionItem


@admin.register(Collection)
class CollectionAdmin(admin.ModelAdmin):
    list_display = ['name', 'user', 'created_at', 'updated_at']
    list_filter = ['created_at', 'updated_at']
    search_fields = ['name', 'user__username']
    ordering = ['-created_at']


@admin.register(CollectionProduct)
class CollectionProductAdmin(admin.ModelAdmin):
    list_display = ['collection', 'product', 'added_at']
    list_filter = ['added_at']
    search_fields = ['collection__name', 'product__subject']
    ordering = ['-added_at']


@admin.register(FavoriteWarehouse)
class FavoriteWarehouseAdmin(admin.ModelAdmin):
    list_display = ['user', 'warehouse', 'added_at']
    list_filter = ['added_at']
    search_fields = ['user__username', 'warehouse__name']
    ordering = ['-added_at']


@admin.register(CollectionItem)
class CollectionItemAdmin(admin.ModelAdmin):
    list_display = ['collection', 'name', 'created_at']
    list_filter = ['created_at']
    search_fields = ['collection__name', 'name']
    ordering = ['-created_at']