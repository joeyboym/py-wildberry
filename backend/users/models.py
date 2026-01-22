from django.contrib.auth.models import AbstractBaseUser, PermissionsMixin, BaseUserManager
from django.db import models
from django.utils import timezone


class UserManager(BaseUserManager):
    """Custom user manager"""
    
    def create_user(self, username, password=None, **extra_fields):
        if not username:
            raise ValueError('The Username field must be set')
        user = self.model(username=username, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user
    
    def create_superuser(self, username, password=None, **extra_fields):
        extra_fields.setdefault('is_staff', True)
        extra_fields.setdefault('is_superuser', True)
        return self.create_user(username, password, **extra_fields)
    
    def get_by_natural_key(self, username):
        return self.get(username=username)


class User(AbstractBaseUser, PermissionsMixin):
    """Custom User model matching existing database structure"""
    username = models.CharField(max_length=150, unique=True, verbose_name='Имя пользователя')
    password = models.CharField(max_length=128, verbose_name='Пароль')
    role = models.CharField(
        max_length=20,
        choices=[
            ('user', 'Пользователь'),
            ('manager', 'Менеджер'),
            ('admin', 'Администратор'),
        ],
        default='user',
        verbose_name='Роль'
    )
    created_at = models.DateTimeField(default=timezone.now, verbose_name='Дата создания')
    updated_at = models.DateTimeField(auto_now=True, verbose_name='Дата обновления')
    
    # Required fields for Django auth
    is_active = models.BooleanField(default=True, verbose_name='Активен')
    is_staff = models.BooleanField(default=False, verbose_name='Персонал')
    is_superuser = models.BooleanField(default=False, verbose_name='Суперпользователь')
    
    # Required fields for AbstractBaseUser
    USERNAME_FIELD = 'username'
    REQUIRED_FIELDS = []
    
    # Custom manager
    objects = UserManager()

    class Meta:
        db_table = 'users'
        verbose_name = 'Пользователь'
        verbose_name_plural = 'Пользователи'

    def __str__(self):
        return self.username
    
    def has_perm(self, perm, obj=None):
        return self.is_superuser or self.is_staff
    
    def has_module_perms(self, app_label):
        return self.is_superuser or self.is_staff


class Token(models.Model):
    """API tokens for Wildberries integration"""
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name='tokens',
        verbose_name='Пользователь'
    )
    token = models.TextField(unique=True, verbose_name='Токен')
    name = models.CharField(max_length=255, verbose_name='Название')

    class Meta:
        db_table = 'tokens'
        verbose_name = 'Токен'
        verbose_name_plural = 'Токены'

    def __str__(self):
        return f"{self.name} ({self.user.username})"