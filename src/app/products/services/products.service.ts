import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product, ProductsResponse } from '../interfaces/product.interface';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

const baseUrl = environment.baseUrl;

interface Options {
  limit?: number;
  offset?: number;
  gender?: string;
}

@Injectable({providedIn: 'root'})
export class ProductsService {

  private http = inject(HttpClient);

  getProducts(options: Options): Observable<ProductsResponse> {
    const { limit = 9, offset = 0, gender = ''} = options;


    return this.http.get<ProductsResponse>(`${baseUrl}/products`, {
      params: {
        limit,
        offset,
        gender,
      }
    }).pipe(
      tap(resp => console.log({resp}))
    )
  };

  // getProducts(options: Options): Observable<Product[]> {
  //   const { limit = 9, offset = 0, gender = ''} = options;


  //   return this.http.get<ProductsResponse>(`${baseUrl}/products`, {
  //     params: {
  //       limit,
  //       offset,
  //       gender,
  //     }
  //   }).pipe(
  //     map(resp => resp.products),
  //     tap(products => console.log({products})),
  //     // tap(products => this.getImageProducts(products.images))
  //   )
  // };

  // getImageProducts(name: string) {
  //   const url = `${baseUrl}/file/product/${name}`;

  //   return this.http.get(url);
  // }

  getProductByIdSlug(idSlug: string): Observable<Product>{
    return this.http.get<Product>(`${baseUrl}/products/${idSlug}`);
  }

}
