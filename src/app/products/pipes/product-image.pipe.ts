import { inject, Pipe, PipeTransform } from '@angular/core';
import { environment } from '../../../environments/environment';

// const baseUrl = 'localhost:3000/api/files/product/';
const baseUrl = environment.baseUrl;

@Pipe({
  name: 'productImage'
})

export class ProductImagePipe implements PipeTransform {


  transform(value: null | string | string[]): string {
    // if(Array.isArray(value)){
    //   return this.http.get(`${baseUrl}/file/product/${value[0]}`);
    // }else if(typeof value === 'string'){
    //   return this.http.get(`${baseUrl}/file/product/${value}`);
    // }else if (value === ''){
    //   return value = './assets/images/no-image.jpg'
    // }
    // Si el arreglo es mayor a 1 se mostrara el primer elemento: array > 1 = primer elemento
    // Si es un string se muestra ese mismo string: string = string
    // Si el value es vacio o algo por estilo se regresa la imagen de sin imagen: placeholder image: ./assets/images/no-images.jpg


    if(typeof value === 'string' && value.startsWith('blob:')){
      return value;
    }

    if(value === null){
      return './assets/images/no-image.jpg'
    }

    if(typeof value === 'string'){
      return `${baseUrl}/files/product/${value}`
    }

    const image = value.at(0);

    if(!image){
      return './assets/images/no-image.jpg'
    }

    return `${baseUrl}/files/product/${image}`

  }
}
