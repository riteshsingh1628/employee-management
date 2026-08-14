import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private apiUrl =
    'https://employee-management-vlte.onrender.com/api/employees';


  constructor(
    private http: HttpClient
  ) {}


  // =====================================
  // GET ALL EMPLOYEES
  // =====================================

  getEmployees(): Observable<any[]> {

    return this.http.get<any[]>(
      this.apiUrl
    );

  }


  // =====================================
  // ADD EMPLOYEE
  // =====================================

  addEmployee(
    employee: any
  ): Observable<any> {

    return this.http.post<any>(
      this.apiUrl,
      employee
    );

  }


  // =====================================
  // UPDATE EMPLOYEE
  // =====================================

  updateEmployee(
    id: string,
    employee: any
  ): Observable<any> {

    return this.http.put<any>(
      `${this.apiUrl}/${id}`,
      employee
    );

  }


  // =====================================
  // DELETE EMPLOYEE
  // =====================================

  deleteEmployee(
    id: string
  ): Observable<any> {

    return this.http.delete<any>(
      `${this.apiUrl}/${id}`
    );

  }

}