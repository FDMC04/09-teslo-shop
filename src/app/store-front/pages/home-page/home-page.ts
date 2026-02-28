import { Component, inject } from '@angular/core';
import { ProductCard } from '../../../products/components/product-card/product-card';
import { ProductsService } from '../../../products/services/products.service';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { Pagination } from '../../../shared/components/pagination/pagination';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';

@Component({
  selector: 'home-page',
  imports: [ProductCard, Pagination],
  templateUrl: './home-page.html',
})
export class HomePage {

  private productsService = inject(ProductsService);

  activateRoute = inject(ActivatedRoute);

  currentPage = toSignal(
    this.activateRoute.queryParamMap.pipe(
      map(params => (params.get('page') ? +params.get('page')! : 1)),
      map(page => (isNaN(page) ? 1 : page))
    ),
    {
      initialValue: 1,
    }
  )

  productsResource = rxResource({
    params: () => ({page: this.currentPage() - 1}),
    stream: ({params}) => {
      return this.productsService.getProducts({
        offset: params.page * 9
      });
    }
  })

  // productsResource = rxResource<Product[], {query: any[]}>({
  //   params: () => ({query: []}),
  //   stream: ({params}) => {
  //     return this.productsService.getProducts({});
  //   }
  // })

}


