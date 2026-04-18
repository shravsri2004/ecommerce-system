import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-searchprod',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './searchprod.component.html'
})
export class SearchprodComponent implements OnInit {

  products: any[] = [];
  filtered: any[] = [];
  searchText = '';
  noResult: boolean = false;

  constructor(private service: ProductService) {}

  async ngOnInit() {
    this.products = await this.service.getProducts();
  }

  search() {
  this.filtered = this.products.filter(p =>
    p.pname.toLowerCase().includes(this.searchText.toLowerCase())
  );

  this.noResult = this.filtered.length === 0;
}
}