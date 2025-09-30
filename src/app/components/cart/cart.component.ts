import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService, CartItem } from '../../services/cart.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {
  items: CartItem[] = [];
  total = 0;

  constructor(private cart: CartService) {
    this.cart.items$.subscribe(items => {
      this.items = items;
      this.total = this.cart.total();
    });
  }

  update(item: CartItem, value: any) {
    const qty = Math.max(1, parseInt(value, 10) || 1);
    this.cart.updateQty(item.product.id, qty);
  }

  remove(id: number) {
    this.cart.remove(id);
  }
}
