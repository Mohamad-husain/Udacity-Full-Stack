import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { RouterModule } from '@angular/router';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-product-item',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './product-item.component.html',
  styleUrls: ['./product-item.component.css']
})
export class ProductItemComponent {
  @Input({ required: true }) product!: Product;
  qty = 1;

  constructor(private cart: CartService) {}

  add() {
    const q = Math.max(1, Math.floor(this.qty || 1));
    this.cart.addToCart(this.product, q);
    alert(`${this.product.name} added to cart ✅`);
  }

}
