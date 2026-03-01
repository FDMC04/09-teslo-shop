import { Component, computed, input } from '@angular/core';
import { Product } from '../../interfaces/product.interface';
import { ProductImagePipe } from '../../pipes/product-image.pipe';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';

@Component({
  selector: 'product-table',
  imports: [ProductImagePipe, RouterLink, CurrencyPipe],
  templateUrl: './product-table.html',
})
export class ProductTable { 
  products = input.required<Product[]>();
  
  // imageUrl = computed(() => {
  //     return `http://localhost:3000/api/files/product/${this.products.images[0]}`;
  //   })
}
