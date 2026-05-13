import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class AdminDashboardServices {
  url = 'http://localhost:5103/api/order/admin/';

  constructor(private http: HttpClient) {}

  getHeaders() {
    return {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token')}`
    };
  }

  getOrderItems(userId: string, status: string, freelancerId: string, itemId: string, itemName: string, page: number) {
    return this.http.get<any[]>(this.url + 'order-items', {
      headers: this.getHeaders(),
      params: {
        userId,
        status,
        freelancerId,
        itemId,
        itemName,
        page,
      }
    });
  }

  getOrderItemDetails(orderItemId: number) {
    return this.http.get<any>(this.url + `order-items/${orderItemId}`, { headers: this.getHeaders() });
  } 

  getStats(){
    return this.http.get<any[]>(this.url + 'order-items/statistics', { headers: this.getHeaders() });
  }

  getMonthlyEarnings(year: number) {
    return this.http.get<any>(
      `${this.url}order-items/graphstats`,
      {
        headers: this.getHeaders(),
        params: {
          year: year.toString()
        }
      }
    );
  }

  payFreelancer(orderItemId: number) {
    return this.http.put<any>(
      `${this.url}order-items/${orderItemId}/pay`,
      {},
      { headers: this.getHeaders() }
    );
  }

  refundClient(orderItemId: number) {
    return this.http.put<any>(
      `${this.url}order-items/${orderItemId}/refund`,
      {},
      { headers: this.getHeaders() }
    );
  }
}
