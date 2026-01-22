from django.db import models
from django.utils import timezone
from django.db.models.signals import post_save, post_delete
from django.dispatch import receiver
from users.models import User


class Warehouse(models.Model):
    """Warehouse information"""
    wb_id = models.IntegerField(unique=True, verbose_name='ID склада WB')
    name = models.CharField(max_length=255, verbose_name='Название')
    city = models.CharField(max_length=100, blank=True, verbose_name='Город')
    address = models.TextField(blank=True, verbose_name='Адрес')
    cargo_type = models.CharField(max_length=100, blank=True, verbose_name='Тип груза')
    delivery_type = models.CharField(max_length=100, blank=True, verbose_name='Тип доставки')
    selected = models.BooleanField(default=False, verbose_name='Выбран')

    class Meta:
        db_table = 'warehouses'
        verbose_name = 'Склад'
        verbose_name_plural = 'Склады'

    def __str__(self):
        return self.name


class Product(models.Model):
    """Product model"""
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='products',
        verbose_name='Пользователь'
    )
    wb_article = models.CharField(max_length=100, verbose_name='Артикул WB')
    token = models.CharField(max_length=255, verbose_name='Токен кабинета')
    
    # Basic product information
    subject = models.TextField(blank=True, verbose_name='Название товара')
    seller_article = models.TextField(blank=True, verbose_name='Артикул продавца')
    sizes = models.TextField(blank=True, verbose_name='Размеры')
    rating = models.FloatField(default=0, verbose_name='Рейтинг')
    markup = models.FloatField(default=0, verbose_name='Наценка')
    price = models.FloatField(default=0, verbose_name='Цена')
    photo = models.TextField(blank=True, verbose_name='Фото')
    stock_total = models.IntegerField(default=0, verbose_name='Общий остаток')
    brand = models.TextField(blank=True, verbose_name='Бренд')
    color = models.TextField(blank=True, verbose_name='Цвет')
    season = models.TextField(blank=True, verbose_name='Сезон')
    material = models.TextField(blank=True, verbose_name='Материал')
    description = models.TextField(blank=True, verbose_name='Описание')
    
    # Additional fields
    plan = models.IntegerField(default=0, verbose_name='План')
    cost_price = models.FloatField(default=0, verbose_name='Себестоимость')
    glue = models.TextField(blank=True, verbose_name='Клей')
    redemption_percent = models.FloatField(default=0, verbose_name='Процент выкупа')
    logistics_coef = models.FloatField(default=0, verbose_name='Коэффициент логистики')
    ad_expense = models.FloatField(default=0, verbose_name='Расходы на рекламу')
    comment = models.TextField(blank=True, verbose_name='Комментарий')
    
    # Price fields from Discounts & Prices API
    base_price = models.FloatField(default=0, verbose_name='Базовая цена')
    discounted_price = models.FloatField(default=0, verbose_name='Цена со скидкой')
    club_discounted_price = models.FloatField(default=0, verbose_name='Цена WB Клуб')
    discount = models.FloatField(default=0, verbose_name='Общая скидка %')
    club_discount = models.FloatField(default=0, verbose_name='Скидка WB Клуб %')
    
    # Timestamps
    created_at = models.DateTimeField(default=timezone.now, verbose_name='Дата создания')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Дата обновления')

    class Meta:
        db_table = 'products'
        verbose_name = 'Товар'
        verbose_name_plural = 'Товары'
        unique_together = ['user', 'wb_article', 'token']

    def __str__(self):
        return f"{self.subject} ({self.wb_article})"
    
    def calculate_stock_total(self):
        """Calculate total stock from all warehouse stocks"""
        from django.db.models import Sum
        total = self.stocks_by_warehouse.aggregate(total=Sum('stock'))['total']
        return total or 0
    
    def update_stock_total(self):
        """Update the stock_total field with calculated value"""
        self.stock_total = self.calculate_stock_total()
        self.save(update_fields=['stock_total'])


class ProductCharacteristic(models.Model):
    """Product characteristics"""
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='characteristics',
        verbose_name='Товар'
    )
    name = models.TextField(verbose_name='Название характеристики')
    value = models.TextField(verbose_name='Значение')

    class Meta:
        db_table = 'product_characteristics'
        verbose_name = 'Характеристика товара'
        verbose_name_plural = 'Характеристики товаров'

    def __str__(self):
        return f"{self.name}: {self.value}"


class ProductStockByWarehouse(models.Model):
    """Product stock information by warehouse"""
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='stocks_by_warehouse',
        verbose_name='Товар'
    )
    warehouse = models.ForeignKey(
        Warehouse,
        on_delete=models.CASCADE,
        related_name='stocks',
        verbose_name='Склад'
    )
    stock = models.IntegerField(default=0, verbose_name='Остаток')
    in_way_to_client = models.IntegerField(default=0, verbose_name='В пути к клиенту')
    in_way_from_client = models.IntegerField(default=0, verbose_name='В пути от клиента')
    quantity_full = models.IntegerField(default=0, verbose_name='Полное количество')
    supplier_article = models.TextField(blank=True, verbose_name='Артикул поставщика')
    barcode = models.TextField(blank=True, verbose_name='Штрихкод')
    category = models.TextField(blank=True, verbose_name='Категория')
    subject = models.TextField(blank=True, verbose_name='Предмет')
    brand = models.TextField(blank=True, verbose_name='Бренд')
    tech_size = models.TextField(blank=True, verbose_name='Технический размер')
    price = models.FloatField(default=0, verbose_name='Цена')
    discount = models.FloatField(default=0, verbose_name='Скидка')
    is_supply = models.BooleanField(default=False, verbose_name='Поставка')
    is_realization = models.BooleanField(default=False, verbose_name='Реализация')
    sc_code = models.TextField(blank=True, verbose_name='Код СЦ')
    last_change_date = models.TextField(blank=True, verbose_name='Дата последнего изменения')

    class Meta:
        db_table = 'product_stocks_by_warehouse'
        verbose_name = 'Остаток товара по складу'
        verbose_name_plural = 'Остатки товаров по складам'

    def __str__(self):
        return f"{self.product.subject} - {self.warehouse.name}"


class ProductDetail(models.Model):
    """Product detailed information"""
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='details',
        verbose_name='Товар'
    )
    details_json = models.TextField(verbose_name='Детали в JSON')

    class Meta:
        db_table = 'product_details'
        verbose_name = 'Детали товара'
        verbose_name_plural = 'Детали товаров'

    def __str__(self):
        return f"Детали {self.product.subject}"


class ProductSale(models.Model):
    """Product sales data"""
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='sales',
        verbose_name='Товар'
    )
    date = models.DateTimeField(verbose_name='Дата')
    quantity = models.IntegerField(verbose_name='Количество')
    sum = models.FloatField(verbose_name='Сумма')
    region = models.TextField(blank=True, verbose_name='Регион')
    source_json = models.TextField(blank=True, verbose_name='Исходные данные')

    class Meta:
        db_table = 'product_sales'
        verbose_name = 'Продажа товара'
        verbose_name_plural = 'Продажи товаров'

    def __str__(self):
        return f"{self.product.subject} - {self.date}"


class ProductSalesReport(models.Model):
    """Product sales reports"""
    product = models.ForeignKey(
        Product,
        on_delete=models.CASCADE,
        related_name='sales_reports',
        verbose_name='Товар'
    )
    report_date = models.DateField(verbose_name='Дата отчета')
    orders_count = models.IntegerField(default=0, verbose_name='Количество заказов')
    orders_revenue = models.FloatField(default=0, verbose_name='Выручка от заказов')
    sales_count = models.IntegerField(default=0, verbose_name='Количество выкупов')
    sales_revenue = models.FloatField(default=0, verbose_name='Выручка от выкупов')
    returns_count = models.IntegerField(default=0, verbose_name='Количество возвратов')
    returns_revenue = models.FloatField(default=0, verbose_name='Выручка от возвратов')
    created_at = models.DateTimeField(default=timezone.now, verbose_name='Дата создания')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Дата обновления')

    class Meta:
        db_table = 'product_sales_report'
        verbose_name = 'Отчет о продажах товара'
        verbose_name_plural = 'Отчеты о продажах товаров'
        unique_together = ['product', 'report_date']

    def __str__(self):
        return f"{self.product.subject} - {self.report_date}"


# Signal handlers to update stock_total when warehouse stocks change
@receiver(post_save, sender=ProductStockByWarehouse)
@receiver(post_delete, sender=ProductStockByWarehouse)
def update_product_stock_total(sender, instance, **kwargs):
    """Update product stock_total when warehouse stock changes"""
    if instance.product:
        instance.product.update_stock_total()