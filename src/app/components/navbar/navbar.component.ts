import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { CartService } from '../../services/cart.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnDestroy {
  totalItems = 0;
  private sub: Subscription;

  constructor(private cart: CartService) {
    this.sub = this.cart.items$.subscribe(() => {
      this.totalItems = this.cart.totalItems();
    });
  }

  ngOnDestroy() {
    this.sub?.unsubscribe();
  }
}
