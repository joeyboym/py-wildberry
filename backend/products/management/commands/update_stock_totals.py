from django.core.management.base import BaseCommand
from products.models import Product


class Command(BaseCommand):
    help = 'Update stock_total field for all products based on warehouse stocks'

    def add_arguments(self, parser):
        parser.add_argument(
            '--dry-run',
            action='store_true',
            help='Show what would be updated without making changes',
        )

    def handle(self, *args, **options):
        dry_run = options['dry_run']
        
        products = Product.objects.all()
        updated_count = 0
        
        self.stdout.write(f'Found {products.count()} products to process...')
        
        for product in products:
            old_stock_total = product.stock_total
            new_stock_total = product.calculate_stock_total()
            
            if old_stock_total != new_stock_total:
                if dry_run:
                    self.stdout.write(
                        f'Would update {product.subject} ({product.wb_article}): '
                        f'{old_stock_total} -> {new_stock_total}'
                    )
                else:
                    product.update_stock_total()
                    self.stdout.write(
                        f'Updated {product.subject} ({product.wb_article}): '
                        f'{old_stock_total} -> {new_stock_total}'
                    )
                updated_count += 1
        
        if dry_run:
            self.stdout.write(
                self.style.SUCCESS(f'Dry run complete. Would update {updated_count} products.')
            )
        else:
            self.stdout.write(
                self.style.SUCCESS(f'Successfully updated {updated_count} products.')
            )
