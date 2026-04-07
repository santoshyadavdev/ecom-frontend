import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { OrderService } from '../../core/services/order.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './checkout.component.html',
})
export class CheckoutComponent {
  fb = inject(FormBuilder);
  orderService = inject(OrderService);
  router = inject(Router);
  error = '';
  loading = false;

  form = this.fb.group({
    name: ['', Validators.required],
    street: ['', Validators.required],
    city: ['', Validators.required],
    state: ['', Validators.required],
    zip: ['', Validators.required],
    country: ['', Validators.required],
  });

  submit() {
    if (this.form.invalid) return;
    this.loading = true;
    this.orderService.checkout(this.form.value).subscribe({
      next: () => this.router.navigate(['/orders']),
      error: (err) => { this.error = err.error?.message || 'Checkout failed'; this.loading = false; },
    });
  }
}
