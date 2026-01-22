from rest_framework import serializers
from .models import Collection, CollectionProduct, FavoriteWarehouse, CollectionItem


class CollectionSerializer(serializers.ModelSerializer):
    class Meta:
        model = Collection
        fields = ['id', 'name', 'description', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']


class CollectionProductSerializer(serializers.ModelSerializer):
    product_subject = serializers.CharField(source='product.subject', read_only=True)
    
    class Meta:
        model = CollectionProduct
        fields = ['id', 'collection', 'product', 'product_subject', 'added_at']
        read_only_fields = ['id', 'added_at']


class FavoriteWarehouseSerializer(serializers.ModelSerializer):
    warehouse_name = serializers.CharField(source='warehouse.name', read_only=True)
    
    class Meta:
        model = FavoriteWarehouse
        fields = ['id', 'warehouse', 'warehouse_name', 'added_at']
        read_only_fields = ['id', 'added_at']


class CollectionItemSerializer(serializers.ModelSerializer):
    class Meta:
        model = CollectionItem
        fields = ['id', 'collection', 'name', 'value', 'created_at']
        read_only_fields = ['id', 'created_at']


