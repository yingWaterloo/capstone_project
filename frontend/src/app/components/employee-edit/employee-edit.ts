import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-edit.html'
})
export class EmployeeEditComponent implements OnInit {
  employeeId = '';
  errorMessage = '';
  employeeForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private router: Router
  ) {
    this.employeeForm = this.fb.group({
      first_name: ['', Validators.required],
      last_name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      gender: ['Other'],
      designation: [''],
      salary: [0],
      date_of_joining: [''],
      department: [''],
      position: [''],
      employee_photo: ['']
    });
  }

  ngOnInit(): void {
    this.employeeId = this.route.snapshot.paramMap.get('id') || '';

    if (!this.employeeId) {
      this.errorMessage = 'Employee ID not found';
      return;
    }

    this.employeeService.getEmployeeById(this.employeeId).subscribe({
      next: (result: any) => {
        console.log('Edit employee result:', result);
        const emp = result?.data?.searchEmployeeById;

        if (emp) {
          this.employeeForm.patchValue(emp);
        } else {
          this.errorMessage = 'Employee not found';
        }
      },
      error: (err) => {
        console.error('Edit load error:', err);
        this.errorMessage =
          err?.graphQLErrors?.[0]?.message ||
          err?.networkError?.message ||
          err?.message ||
          'Failed to load employee';
      }
    });
  }

  onSubmit() {
    this.errorMessage = '';

    if (this.employeeForm.invalid) {
      this.employeeForm.markAllAsTouched();
      this.errorMessage = 'Please fill in all required fields.';
      return;
    }

    this.employeeService.updateEmployee(this.employeeId, this.employeeForm.value).subscribe({
      next: (result: any) => {
        console.log('Update success:', result);
        this.router.navigate(['/employees']);
      },
      error: (err) => {
        console.error('Update error:', err);
        this.errorMessage =
          err?.graphQLErrors?.[0]?.message ||
          err?.networkError?.message ||
          err?.message ||
          'Failed to update employee';
      }
    });
  }
}