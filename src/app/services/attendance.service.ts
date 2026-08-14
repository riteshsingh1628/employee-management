import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AttendanceService {

  private apiUrl =
    'http://localhost:5000/api/attendance';


  constructor(
    private http: HttpClient
  ) {}


  getAttendance(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }


  addAttendance(
    data: any
  ): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      data
    );

  }


  updateAttendance(
    id: string,
    data: any
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      data
    );

  }


  deleteAttendance(
    id: string
  ): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );

  }

}