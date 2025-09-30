import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Product } from '../models/product.model';

export interface CartItem {
  product: Product;
  qty: number;
}

const STORAGE_KEY = 'mystore_cart_v1';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private itemsSubject = new BehaviorSubject<CartItem[]>(this.loadFromStorage());
  items$ = this.itemsSubject.asObservable();

  get items(): CartItem[] { return this.itemsSubject.getValue(); }

  private persist(items: CartItem[]) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {  }
  }

  private loadFromStorage(): CartItem[] {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch { return []; }
  }

  addToCart(product: Product, qty = 1) {
    const items = [...this.items];
    const idx = items.findIndex(i => i.product.id === product.id);
    if (idx > -1) {
      items[idx].qty += qty;
    } else {
      items.push({ product, qty });
    }
    this.itemsSubject.next(items);
    this.persist(items);
  }

  updateQty(productId: number, qty: number) {
    const items = this.items.map(i => i.product.id === productId ? { ...i, qty } : i).filter(i => i.qty > 0);
    this.itemsSubject.next(items);
    this.persist(items);
  }

  remove(productId: number) {
    const items = this.items.filter(i => i.product.id !== productId);
    this.itemsSubject.next(items);
    this.persist(items);
  }

  clear() {
    this.itemsSubject.next([]);
    localStorage.removeItem(STORAGE_KEY);
  }

  total(): number {
    return this.items.reduce((s, i) => s + i.product.price * i.qty, 0);
  }

  totalItems(): number {
    return this.items.reduce((s, i) => s + i.qty, 0);
  }
}
