import { Component, HostListener, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../employee.service';
import { Employee } from '../model/employee';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './employee.component.html',
  styleUrls: ['./employee.component.css']
})
export class EmployeeComponent implements OnInit {

  employees: Employee[] = [];

  page = 0;
  size = 20;
  loading = false;
  lastPage = false;

  constructor(private service: EmployeeService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    if (this.loading || this.lastPage) return;

    this.loading = true;

    this.service.getEmployees(this.page, this.size).subscribe({
      next: (res: any) => {

        const data = res?.content ?? res ?? [];

        this.employees = [...this.employees, ...data];

        this.lastPage = res?.last ?? false;
        this.page++;

        this.loading = false;
      },
      error: (err) => {
        console.error('API error:', err);
        this.loading = false;
      }
    });
  }

  @HostListener("window:scroll", [])
  onScroll(): void {
    const scrollPosition = window.innerHeight + window.scrollY;
    const pageHeight = document.documentElement.scrollHeight;

    if (scrollPosition + 300 >= pageHeight) {
      this.loadEmployees();
    }
  }
}