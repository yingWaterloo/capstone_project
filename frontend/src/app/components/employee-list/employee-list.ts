import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-employee-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './employee-list.html'
})
export class EmployeeListComponent implements OnInit {
  employees: any[] = [];
  department = '';
  position = '';
  errorMessage = '';

  constructor(
    private employeeService: EmployeeService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees() {
    this.errorMessage = '';

    this.employeeService.getAllEmployees().subscribe({
      next: (result: any) => {
        console.log('getAllEmployees result:', result);

        if (result?.data?.getAllEmployees) {
          this.employees = result.data.getAllEmployees;
        } else {
          this.employees = [];
          this.errorMessage = 'Unable to load employees.';
        }
      },
      error: (err) => {
        console.error('Load employees error:', err);
        this.errorMessage =
          err?.graphQLErrors?.[0]?.message ||
          err?.networkError?.message ||
          err?.message ||
          'Failed to load employees';
      }
    });
  }

  search() {
    this.employeeService.searchEmployees(this.department, this.position).subscribe({
      next: (result: any) => {
        console.log('search result:', result);

        if (result?.data?.searchEmployees) {
          this.employees = result.data.searchEmployees;
        } else {
          this.employees = [];
          this.errorMessage = 'No matching employees found.';
        }
      },
      error: (err) => {
        console.error('Search error:', err);
        this.errorMessage =
          err?.graphQLErrors?.[0]?.message ||
          err?.networkError?.message ||
          err?.message ||
          'Search failed';
      }
    });
  }

  deleteEmployee(id: string) {
    if (!confirm('Are you sure you want to delete this employee?')) {
      return;
    }

    this.employeeService.deleteEmployee(id).subscribe({
      next: () => this.loadEmployees(),
      error: (err) => {
        console.error('Delete error:', err);
        this.errorMessage =
          err?.graphQLErrors?.[0]?.message ||
          err?.networkError?.message ||
          err?.message ||
          'Failed to delete employee';
      }
    });
  }

  logout() {
    this.authService.logout();
  }
}