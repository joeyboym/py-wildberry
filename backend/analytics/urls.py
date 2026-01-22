from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'dashboard', views.DashboardStatsViewSet, basename='dashboard')
router.register(r'collections', views.CollectionViewSet, basename='collection')
router.register(r'collection-products', views.CollectionProductViewSet, basename='collection-product')
router.register(r'favorite-warehouses', views.FavoriteWarehouseViewSet, basename='favorite-warehouse')
router.register(r'collection-items', views.CollectionItemViewSet, basename='collection-item')

urlpatterns = [
    path('', include(router.urls)),
]


