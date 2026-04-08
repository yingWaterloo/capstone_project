import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators, FormGroup } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';

@Component({
  selector: 'app-employee-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './employee-add.html'
})
export class EmployeeAddComponent {
  errorMessage = '';
  employeeForm: FormGroup;

  constructor(
    private fb: FormBuilder,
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

  onSubmit() {
    this.errorMessage = '';
    console.log('Save Employee clicked');
    console.log('Form value:', this.employeeForm.value);

    if (this.employeeForm.invalid) {
      console.log('Form invalid');
      this.employeeForm.markAllAsTouched();
      this.errorMessage = 'Please fill in all required fields correctly.';
      return;
    }

    this.employeeService.addEmployee(this.employeeForm.value).subscribe({
      next: (result: any) => {
        console.log('Add employee success:', result);
        alert('Employee added successfully');
        this.router.navigate(['/employees']);
      },
      error: (err) => {
        console.error('Add employee error:', err);
        this.errorMessage =
          err?.graphQLErrors?.[0]?.message ||
          err?.message ||
          'Failed to add employee';
      }
    });
  }
}