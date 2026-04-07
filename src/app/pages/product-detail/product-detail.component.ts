import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService, Product } from '../../core/services/product.service';
import { CartService } from '../../core/services/cart.service';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './product-detail.component.html',
})
export class ProductDetailComponent implements OnInit {
  route = inject(ActivatedRoute);
  productService = inject(ProductService);
  cartService = inject(CartService);
  auth = inject(AuthService);
  product: Product | null = null;
  added = false;

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id')!;
    this.productService.getProduct(id).subscribe(p => this.product = p);
  }

  addToCart() {
    if (!this.product) return;
    this.cartService.addToCart({
      productId: this.product._id,
      name: this.product.name,
      price: this.product.price,
      quantity: 1,
      image: this.product.images?.[0],
    }).subscribe(() => { this.added = true; setTimeout(() => this.added = false, 2000); });
  }
}
