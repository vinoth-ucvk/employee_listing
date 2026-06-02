import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {

  private baseUrl = 'http://localhost:8080/api/employees';

  constructor(private http: HttpClient) {}

  getEmployees(page: number, size: number) {
    return this.http.get<any>(
      `${this.baseUrl}?page=${page}&size=${size}`
    );
  }
}