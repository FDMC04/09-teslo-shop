import { Component, inject, input, linkedSignal } from '@angular/core';
import { Product } from '../../../products/interfaces/product.interface';
import { ProductsService } from '../../../products/services/products.service';
import { rxResource } from '@angular/core/rxjs-interop';
import { of } from 'rxjs';
import { ActivatedRoute } from '@angular/router';
import { ProductCarousel } from '../../../products/components/product-carousel/product-carousel';

@Component({
  selector: 'product-page',
  imports: [ProductCarousel],
  templateUrl: './product-page.html',
})
export class ProductPage {

  activatedRoute = inject(ActivatedRoute);
  productService = inject(ProductsService);

  productIdSlug: string = this.activatedRoute.snapshot.params['idSlug'];

  productResource = rxResource({
    params: () => ({idSlug: this.productIdSlug}),
    stream: ({params}) => {
      return this.productService.getProductByIdSlug(params.idSlug)
    }
  })

}
