import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {FormsModule, NgForm} from '@angular/forms';
import { Router } from '@angular/router';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  submitting = false;

  constructor(private cart: CartService, private router: Router) {}

  submit(f: NgForm) {
    if (f.invalid) {
      f.form.markAllAsTouched();
      return;
    }

    if (this.cart.items.length === 0) {
      alert('Your cart is empty.');
      return;
    }

    this.submitting = true;

    setTimeout(() => {
      const order = {
        id: Math.floor(Math.random() * 1000000),
        items: this.cart.items,
        customer: f.value,
        total: this.cart.total()
      };
      console.log('Order placed', order);
      this.cart.clear();
      this.router.navigate(['/order-success']);
      this.submitting = false;
    }, 900);
  }
}
