import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  private apiUrl =
    'https://employee-management-vlte.onrender.com/api/attendance';


  constructor(
    private http: HttpClient
  ) {}


  // =====================================
  // GET ALL ATTENDANCE
  // =====================================

  getAttendance(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }


  // =====================================
  // ADD ATTENDANCE
  // =====================================

  addAttendance(
    data: any
  ): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      data
    );

  }


  // =====================================
  // UPDATE ATTENDANCE
  // =====================================

  updateAttendance(
    id: string,
    data: any
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      data
    );

  }


  // =====================================
  // DELETE ATTENDANCE
  // =====================================

  deleteAttendance(
    id: string
  ): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );

  }

}