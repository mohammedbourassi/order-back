import { Component } from '@angular/core';
import { CartService } from '../../../../core/services/cart.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart.component',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css',
})
export class CartComponent {
  cartItems: any[] = [];

  item: any = {
    service_id: 2,
    title: 'Logo Design',
    unit_price: 30,
    quantity: 1,
    item_type: 'Service'
  };

  constructor(private cartService: CartService) {}

  ngOnInit() {
    this.cartService.addToCart(this.item);
    this.cartService.cart$.subscribe((items: any[]) => {
      this.cartItems = items;
    });
  }

  increaseQuantity(id: number) {
    this.cartService.increaseQuantity(id);
  }

  decreaseQuantity(id: number) {
    this.cartService.decreaseQuantity(id);
  }

  removeItem(id: number) {
    this.cartService.removeItem(id);
  }

  placeOrder() {
    this.cartService.checkout().subscribe({
      next: (res: any) => {
        console.log('Order success:', res);
        this.cartService.clearCart();
      },
      error: (err: any) => {
        console.error('Order failed:', err);
      }
    });
  }

  getTotal() {
    return this.cartService.getTotal();
  }
}
