import { Component, OnInit, ChangeDetectorRef, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { EmployeeService } from '../../services/employee';
import { finalize } from 'rxjs/operators';

@Component({
  selector: 'app-employee-details',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './employee-details.html'
})
export class EmployeeDetailsComponent implements OnInit {
  employee: any = null;
  errorMessage = '';
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private employeeService: EmployeeService,
    private cdr: ChangeDetectorRef,
    private ngZone: NgZone
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';

    if (!id) {
      this.loading = false;
      this.errorMessage = 'Employee not found';
      this.cdr.detectChanges();
      return;
    }

    console.log('Fetching employee id:', id);

    this.employeeService
      .getEmployeeById(id)
      .pipe(
        finalize(() => {
          this.ngZone.run(() => {
            console.log('Finalize triggered → loading false');
            this.loading = false;
            this.cdr.detectChanges();
          });
        })
      )
      .subscribe({
        next: (result: any) => {
          console.log('details result:', result);

          const employeeData = result?.data?.searchEmployeeById;

          this.ngZone.run(() => {
            if (employeeData) {
              this.employee = employeeData;
              this.errorMessage = '';
            } else {
              this.employee = null;
              this.errorMessage = 'Employee not found';
            }

            this.cdr.detectChanges();
          });
        },
        error: (err) => {
          console.error('details error:', err);

          this.ngZone.run(() => {
            this.employee = null;
            this.errorMessage =
              err?.graphQLErrors?.[0]?.message ||
              err?.networkError?.message ||
              err?.message ||
              'Failed to load employee';

            this.cdr.detectChanges();
          });
        }
      });
  }
}