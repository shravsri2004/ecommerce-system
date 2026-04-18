import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  products: any[] = [];

  constructor(private http: HttpClient) {}

  getProducts() {
    if (this.products.length > 0) {
      return Promise.resolve(this.products);
    }

    return this.http.get<any[]>('assets/db.json').toPromise().then(data => {
      this.products = data || [];
      return this.products;
    });
  }

  deleteProduct(index: number) {
    this.products.splice(index, 1);
  }
}