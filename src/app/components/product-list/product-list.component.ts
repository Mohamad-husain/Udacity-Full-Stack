import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';
import { ProductItemComponent } from '../product-item/product-item.component';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, ProductItemComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  loading = true;
  error = '';

  constructor(private ps: ProductService) {}

  ngOnInit(): void {
    this.ps.getAll().subscribe({
      next: data => { this.products = data; this.loading = false; },
      error: err => { this.error = 'Failed to load products.'; this.loading = false; }
    });
  }
}
