import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ClientOrderService {
  private apiUrl = 'http://localhost:5103/api/order';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      Authorization: `Bearer ${token}`,
    };
  }

  getOrders(page: number = 1) {
    return this.http.get<any>(this.apiUrl, {
      headers: this.getHeaders(),
      params: { page: page.toString() },
    });
  }
  
  getOrder(id: string) {
    return this.http.get(
      `${this.apiUrl}/${id}`,
      { headers: this.getHeaders() }
    );
  }

  cancelOrderItem(orderId: number, serviceId: number) {
    return this.http.put(
      `${this.apiUrl}/${orderId}/items/${serviceId}/cancel`,
      {},
      { headers: this.getHeaders() }
    );
  }
}
