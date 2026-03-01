import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product, ProductsResponse } from '../interfaces/product.interface';
import { Observable, of, tap } from 'rxjs';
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

  private productsCache = new Map<string, ProductsResponse>();

  private productCache =  new Map<string, Product>();

  getProducts(options: Options): Observable<ProductsResponse> {
    const { limit = 9, offset = 0, gender = ''} = options;

    const key = `${limit}-${offset}-${gender}`; //9-0-''
    if(this.productsCache.has(key)) return of(this.productsCache.get(key)!);

    return this.http.get<ProductsResponse>(`${baseUrl}/products`, {
      params: {
        limit,
        offset,
        gender,
      }
    }).pipe(
      tap(resp => console.log({resp})),
      tap(resp => this.productsCache.set(key, resp))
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
    const key = `${idSlug}`;
    if(this.productCache.has(key)) return of(this.productCache.get(key)!);

    return this.http.get<Product>(`${baseUrl}/products/${idSlug}`).pipe(
      tap(resp => this.productCache.set(key, resp))
    );
  }


  getProductById(id: string): Observable<Product>{
    const key = `${id}`;
    if(this.productCache.has(key)) return of(this.productCache.get(key)!);

    return this.http.get<Product>(`${baseUrl}/products/${id}`).pipe(
      tap(resp => this.productCache.set(key, resp))
    );
  }


  updateProduct(id: string, productLike: Partial<Product>):Observable<Product>{
    // console.log('Actualizando Producto')
    return this.http.patch<Product>(`${baseUrl}/products/${id}`, productLike)
  }

}
