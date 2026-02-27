import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { ProductsResponse } from '../../../products/interfaces/product.interface';
import { ProductsService } from '../../../products/services/products.service';
import { ProductCard } from '../../../products/components/product-card/product-card';

@Component({
  selector: 'gender-page',
  imports: [ProductCard],
  templateUrl: './gender-page.html',
})
export class GenderPage { 
  private productService = inject(ProductsService);

  route = inject(ActivatedRoute);

  gender = toSignal(
    this.route.params.pipe(
      map(({gender}) => gender)
    )
  )

  productGenderResource = rxResource<ProductsResponse, {gender: string}>({
    params: () => ({gender: this.gender()}),
    stream: ({params}) => {
      return this.productService.getProducts({
        gender: params.gender
      })
    }
  })
}
