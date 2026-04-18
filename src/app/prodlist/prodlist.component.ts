import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-prodlist',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './prodlist.component.html'
})
export class ProdlistComponent implements OnInit {

  products: any[] = [];

  constructor(private service: ProductService) {}

  async ngOnInit() {
    this.products = await this.service.getProducts();
  }

  deleteProduct(index: number) {
    this.service.deleteProduct(index);
  }
}