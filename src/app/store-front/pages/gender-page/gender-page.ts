import { Component, inject } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { map } from 'rxjs';
import { ProductsResponse } from '../../../products/interfaces/product.interface';
import { ProductsService } from '../../../products/services/products.service';
import { ProductCard } from '../../../products/components/product-card/product-card';
import { PaginationService } from '../../../shared/components/pagination/pagination.service';
import { Pagination } from '../../../shared/components/pagination/pagination';

@Component({
  selector: 'gender-page',
  imports: [ProductCard, Pagination],
  templateUrl: './gender-page.html',
})
export class GenderPage {
  private productService = inject(ProductsService);

  paginationService = inject(PaginationService);

  route = inject(ActivatedRoute);

  gender = toSignal(
    this.route.params.pipe(
      map(({gender}) => gender)
    )
  )

  productGenderResource = rxResource<ProductsResponse, {gender: string, page: number}>({
    params: () => ({page: this.paginationService.currentPage() - 1, gender: this.gender() }),
    stream: ({params}) => {
      return this.productService.getProducts({
        offset: params.page * 9,
        gender: params.gender
      })
    }
  })
}
