import { Component, inject, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProductService, Product } from '../../core/services/product.service';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  templateUrl: './product-list.component.html',
})
export class ProductListComponent implements OnInit {
  productService = inject(ProductService);
  products: Product[] = [];
  total = 0;
  page = 1;
  pages = 1;
  search = '';
  loading = false;

  ngOnInit() {
    this.load();
  }

  load() {
    this.loading = true;
    this.productService.getProducts({ page: this.page, limit: 12, search: this.search }).subscribe({
      next: (res) => {
        this.products = res.products;
        this.total = res.total;
        this.pages = res.pages;
        this.loading = false;
      },
      error: () => this.loading = false,
    });
  }

  onSearch() {
    this.page = 1;
    this.load();
  }
}
