import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { CartService } from '../../services/cart.service';
import { Location } from '@angular/common';
import { NgIf, NgFor } from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-product-detail',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.css']
})
export class ProductDetailComponent implements OnInit {
  product?: Product;
  qty = 1;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private ps: ProductService,
    private cart: CartService,
    private location: Location
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.ps.getAll().subscribe(list => {
      this.product = list.find(p => p.id === id);
      this.loading = false;
    }, () => { this.loading = false; });
  }

  addToCart() {
    if (!this.product) return;
    this.cart.addToCart(this.product, Math.max(1, Math.floor(this.qty)));
  }

  back() { this.location.back(); }
}
