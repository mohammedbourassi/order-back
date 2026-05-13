import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  

  private cartSubject = new BehaviorSubject<any[]>(this.getItemsFromStorage());
  cart$ = this.cartSubject.asObservable();

  constructor(private http: HttpClient) {}

  // ================= STORAGE =================
  private getItemsFromStorage(): any[] {
    const data = localStorage.getItem('cart');
    return data ? JSON.parse(data) : [];
  }

  private save(cart: any[]) {
    localStorage.setItem('cart', JSON.stringify(cart));
    this.cartSubject.next(cart);
  }

  // ================= GETTERS =================
  getItems() {
    return this.cartSubject.value;
  }

  getCount(): number {
    return this.cartSubject.value.reduce((acc, item) => acc + item.quantity, 0);
  }

  getTotal(): number {
    return this.cartSubject.value.reduce(
      (sum, item) => sum + item.unit_price * item.quantity,
      0
    );
  }

  // ================= ACTIONS =================
  addToCart(product: any) {
    const current = this.cartSubject.value;

    const exists = current.find(p => p.service_id === product.service_id);

    let updated;

    if (!exists) {
      updated = [
        ...current,
        {
          item_type: product.item_type || 'service',
          service_id: product.service_id,
          title: product.title,
          unit_price: product.unit_price,
          quantity: 1,
          seller_profile_id: product.seller_profile_id
        }
      ];
    } else if(exists.item_type == "product") {
      updated = current.map(p =>
        p.service_id === product.service_id
          ? { ...p, quantity: p.quantity + 1 }
          : p
      );
    }
    else {
      updated = current.map(p =>
        p.service_id === product.service_id
          ? { ...p, quantity: p.quantity }
          : p
      );
    }

    this.save(updated);
  }

  increaseQuantity(serviceId: number) {
    const updated = this.cartSubject.value.map(item =>
      item.service_id === serviceId
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    this.save(updated);
  }

  decreaseQuantity(serviceId: number) {
    const updated = this.cartSubject.value.map(item =>
      item.service_id === serviceId
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    );

    this.save(updated);
  }

  removeItem(serviceId: number) {
    const updated = this.cartSubject.value.filter(
      p => p.service_id !== serviceId
    );

    this.save(updated);
  }

  clearCart() {
    this.save([]);
    localStorage.removeItem('cart');
  }

  // ================= ORDER =================
  placeOrder() {
    const body = {
      cart: this.getItems(),
    };

    return this.http.post('http://localhost:8080/api/order/add', body);
  }

  checkout() {
    const cart = this.getItemsFromStorage();

    const payload = {
      cart: cart.map(item => ({
        service_id: item.service_id,
        quantity: item.quantity
      }))
    };

    const token = localStorage.getItem('jwt');

    return this.http.post(
      'http://localhost:8080/api/order/add',
      payload,
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );
  }

}
