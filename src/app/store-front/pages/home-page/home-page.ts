import { Component, inject } from '@angular/core';
import { ProductCard } from '../../../products/components/product-card/product-card';
import { ProductsService } from '../../../products/services/products.service';
import { rxResource } from '@angular/core/rxjs-interop';

@Component({
  selector: 'home-page',
  imports: [ProductCard],
  templateUrl: './home-page.html',
})
export class HomePage {

  private productsService = inject(ProductsService);

  productsResource = rxResource({
    params: () => ({}),
    stream: ({params}) => {
      return this.productsService.getProducts({});
    }
  })

  // productsResource = rxResource<Product[], {query: any[]}>({
  //   params: () => ({query: []}),
  //   stream: ({params}) => {
  //     return this.productsService.getProducts({});
  //   }
  // })

}


