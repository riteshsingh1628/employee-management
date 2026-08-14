import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class DepartmentService {

  private apiUrl =
    'https://employee-management-vlte.onrender.com/api/departments';


  constructor(
    private http: HttpClient
  ) {}


  // =====================================
  // GET ALL DEPARTMENTS
  // =====================================

  getDepartments(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }


  // =====================================
  // ADD DEPARTMENT
  // =====================================

  addDepartment(
    data: any
  ): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      data
    );

  }


  // =====================================
  // UPDATE DEPARTMENT
  // =====================================

  updateDepartment(
    id: string,
    data: any
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      data
    );

  }


  // =====================================
  // DELETE DEPARTMENT
  // =====================================

  deleteDepartment(
    id: string
  ): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );

  }

}