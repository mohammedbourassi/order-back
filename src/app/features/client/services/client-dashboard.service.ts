import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ClientDashboardService {
  private apiUrl = 'http://localhost:5103/api/order';

  constructor(private http: HttpClient) {}

  private getHeaders() {
    return {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    };
  }
   getStats() {
    return this.http.get<any>(
      `${this.apiUrl}/statistics`,
      this.getHeaders()
    );
  }

  getOrderItemsStats() {
    return this.http.get<any>(
      `${this.apiUrl}/items/statistics`,
      this.getHeaders()
    );
  }
}
