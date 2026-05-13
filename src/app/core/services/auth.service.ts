import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'http://localhost:5103/api';

  private userSubject = new BehaviorSubject<any>(null);
  user$ = this.userSubject.asObservable();

  

  constructor(private http: HttpClient) {}

  getMe(): Observable<any> {
    const token = localStorage.getItem('jwt');

    return this.http.get(`${this.apiUrl}/order-user/roles`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).pipe(
      tap((user: any) => this.userSubject.next(user))
    );
  }

  loadUser() {
    this.getMe().subscribe({
      error: () => this.userSubject.next(null)
    });
  }

  get currentUser() {
    return this.userSubject.value;
  }

  isFreelancer(): boolean {
    return this.currentUser?.roles?.includes('ROLE_FREELANCER') ?? false;
  }

  isClient(): boolean {
    return this.currentUser?.roles?.includes('ROLE_CLIENT') ?? false;
  }

  isAdmin(): boolean {
    return this.currentUser?.roles?.includes('ROLE_ADMIN') ?? false;
  }


}
