import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FreelancerOrderService {
  private baseUrl = `http://localhost:5103/api/order`;

  constructor(private http: HttpClient) {}

  private getHeaders() {
    const token = localStorage.getItem('token');
    return {
      Authorization: `Bearer ${token}`,
    };
  }

  getRequests(page: number = 1, search: string, status: string) {
    return this.http.get<any>(
      `${this.baseUrl}/freelancer/items/request`,
      {
        headers: this.getHeaders(),
        params: {
          page: page.toString(),
          search: search,
          status: status,
        },
      }
    );
  }

  getStats() {
    return this.http.get<any>(
      `${this.baseUrl}/freelancer/items/statistics`,
      { headers: this.getHeaders() }
    );
  }

  getFreelancerItemById(id: number) {
    return this.http.get<any>(
      `${this.baseUrl}/freelancer/items/request/${id}`,
      { headers: this.getHeaders() }
    );
  }
  accept(orderId: number, serviceId: number) {
    return this.http.put(
      `${this.baseUrl}/freelancer/${orderId}/items/request/${serviceId}/accept`,
      {},
      { headers: this.getHeaders() }
    );
  }

  reject(orderId: number, serviceId: number) {
    return this.http.put(
      `${this.baseUrl}/freelancer/${orderId}/items/request/${serviceId}/reject`,
      {},
      { headers: this.getHeaders() }
    );
  }

  complete(orderId: number, serviceId: number) {
    return this.http.put(
      `${this.baseUrl}/freelancer/${orderId}/items/request/${serviceId}/completed`,
      {},
      { headers: this.getHeaders() }
    );
  }


  getMonthlyEarnings(year: number) {
    return this.http.get<any>(
      `${this.baseUrl}/freelancer/graphstats`,
      {
        headers: this.getHeaders(),
        params: {
          year: year.toString()
        }
      }
    );
  }

  
}
