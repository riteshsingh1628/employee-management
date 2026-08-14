import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class LeaveService {

  private apiUrl =
    'https://employee-management-vl1e.onrender.com/api/leaves';


  constructor(
    private http: HttpClient
  ) {}


  // =====================================
  // GET ALL LEAVES
  // =====================================

  getLeaves(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }


  // =====================================
  // ADD LEAVE
  // =====================================

  addLeave(
    leave: any
  ): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      leave
    );

  }


  // =====================================
  // UPDATE LEAVE
  // =====================================

  updateLeave(
    id: string,
    leave: any
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      leave
    );

  }


  // =====================================
  // APPROVE LEAVE
  // =====================================

  approveLeave(
    id: string
  ): Observable<any> {

    return this.http.patch<any>(
      `${this.apiUrl}/${id}/approve`,
      {}
    );

  }


  // =====================================
  // REJECT LEAVE
  // =====================================

  rejectLeave(
    id: string
  ): Observable<any> {

    return this.http.patch<any>(
      `${this.apiUrl}/${id}/reject`,
      {}
    );

  }


  // =====================================
  // DELETE LEAVE
  // =====================================

  deleteLeave(
    id: string
  ): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );

  }

}