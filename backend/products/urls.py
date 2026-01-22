from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'', views.ProductViewSet, basename='product')
router.register(r'warehouses', views.WarehouseViewSet, basename='warehouse')
router.register(r'characteristics', views.ProductCharacteristicViewSet, basename='characteristic')
router.register(r'stocks', views.ProductStockByWarehouseViewSet, basename='stock')
router.register(r'sales-reports', views.ProductSalesReportViewSet, basename='sales-report')

urlpatterns = [
    path('', include(router.urls)),
]


