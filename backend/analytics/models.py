from django.db import models
from django.utils import timezone
from products.models import Product


class Collection(models.Model):
    """Product collections"""
    user = models.ForeignKey(
        'users.User',
        on_delete=models.CASCADE,
        related_name='collections',
        verbose_name='Пользователь'
    )
    name = models.CharField(max_length=255, verbose_name='Название коллекции')
    description = models.TextField(blank=True, verbose_name='Описание')
    created_at = models.DateTimeField(default=timezone.now, verbose_name='Дата создания')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Дата обновления')

    class Meta:
        db_table = 'collections'
        verbose_name = 'Коллекция'
        verbose_name_plural = 'Коллекции'

    def __str__(self):
        return self.name


class CollectionProduct(models.Model):
    """Products in collections"""
    collection = models.ForeignKey(
        Collection,
        on_delete=models.CASCADE,
        related_name='products',
        verbose_name='Коллекция'
    )
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='collections',
        verbose_name='Товар'
    )
    added_at = models.DateTimeField(default=timezone.now, verbose_name='Дата добавления')

    class Meta:
        db_table = 'collection_products'
        verbose_name = 'Товар в коллекции'
        verbose_name_plural = 'Товары в коллекциях'
        unique_together = ['collection', 'product']

    def __str__(self):
        return f"{self.collection.name} - {self.product.subject}"


class FavoriteWarehouse(models.Model):
    """User's favorite warehouses"""
    user = models.ForeignKey(
        'users.User',
        on_delete=models.CASCADE,
        related_name='favorite_warehouses',
        verbose_name='Пользователь'
    )
    warehouse = models.ForeignKey(
        'products.Warehouse',
        on_delete=models.CASCADE,
        related_name='favorites',
        verbose_name='Склад'
    )
    added_at = models.DateTimeField(default=timezone.now, verbose_name='Дата добавления')

    class Meta:
        db_table = 'favorite_warehouses'
        verbose_name = 'Избранный склад'
        verbose_name_plural = 'Избранные склады'
        unique_together = ['user', 'warehouse']

    def __str__(self):
        return f"{self.user.username} - {self.warehouse.name}"


class CollectionItem(models.Model):
    """Collection items (additional data)"""
    collection = models.ForeignKey(
        Collection,
        on_delete=models.CASCADE,
        related_name='items',
        verbose_name='Коллекция'
    )
    name = models.CharField(max_length=255, verbose_name='Название элемента')
    value = models.TextField(verbose_name='Значение')
    created_at = models.DateTimeField(default=timezone.now, verbose_name='Дата создания')

    class Meta:
        db_table = 'collection_items'
        verbose_name = 'Элемент коллекции'
        verbose_name_plural = 'Элементы коллекций'

    def __str__(self):
        return f"{self.collection.name} - {self.name}"