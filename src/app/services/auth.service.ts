import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  // ================================
  // LIVE BACKEND URL
  // ================================

  private apiUrl =
    'https://employee-management-vl1e.onrender.com/api/auth';


  constructor(
    private http: HttpClient
  ) {}


  // ================================
  // SIGNUP
  // ================================

  signup(data: any): Observable<any> {

    return this.http.post<any>(
      `${this.apiUrl}/signup`,
      data
    );

  }


  // ================================
  // LOGIN
  // ================================

  login(data: any): Observable<any> {

    return this.http.post<any>(
      `${this.apiUrl}/login`,
      data
    );

  }


  // ================================
  // SAVE LOGIN
  // ================================

  saveLogin(response: any) {

    localStorage.setItem(
      'token',
      response.token
    );

    localStorage.setItem(
      'user',
      JSON.stringify(response.user)
    );

  }


  // ================================
  // LOGOUT
  // ================================

  logout() {

    localStorage.removeItem('token');

    localStorage.removeItem('user');

  }


  // ================================
  // CHECK LOGIN
  // ================================

  isLoggedIn(): boolean {

    return !!localStorage.getItem(
      'token'
    );

  }

}