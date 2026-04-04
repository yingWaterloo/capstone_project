import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EmployeeService } from '../../services/employee';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Auth } from '../../services/auth';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, RouterLink],
  templateUrl: './employee-list.html'
})
export class EmployeeListComponent implements OnInit {
  employees: any[] = [];
  department = '';
  position = '';

  constructor(
    private employeeService: EmployeeService,
    private authService: Auth,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadEmployees();
  }

  loadEmployees() {
    this.employeeService.getAllEmployees().subscribe({
      next: (result: any) => {
        this.employees = result.data.getAllEmployees;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  search() {
    this.employeeService.searchEmployees(this.department, this.position).subscribe({
      next: (result: any) => {
        this.employees = result.data.searchEmployees;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  deleteEmployee(id: string) {
    this.employeeService.deleteEmployee(id).subscribe({
      next: () => this.loadEmployees(),
      error: (err) => console.error(err)
    });
  }

  logout() {
    this.authService.logout();
  }
}