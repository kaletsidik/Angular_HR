import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Employee, Company, Department } from '../../../models/hr.models';

export interface EmployeeDialogData {
  employee: Employee | null;
  isEdit: boolean;
  companies: Company[];
  departments: Department[];
}

@Component({
  selector: 'app-employee-dialog',
  templateUrl: './employee-dialog.component.html',
  styleUrls: ['./employee-dialog.component.css']
})
export class EmployeeDialogComponent implements OnInit {
  employeeForm: FormGroup;
  isEdit: boolean;
  companies: Company[] = [];
  departments: Department[] = [];
  filteredDepartments: Department[] = [];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<EmployeeDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: EmployeeDialogData
  ) {
    this.isEdit = data.isEdit;
    this.companies = data.companies;
    this.departments = data.departments;
    this.employeeForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data.employee) {
      this.employeeForm.patchValue(this.data.employee);
      this.onCompanyChange(this.data.employee.companyId);
    }
  }

  createForm(): FormGroup {
    return this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      position: ['', [Validators.required]],
      companyId: ['', [Validators.required]],
      departmentId: ['', [Validators.required]],
      status: ['active', [Validators.required]],
      hireDate: [new Date(), [Validators.required]],
      managerId: [''],
      address: this.fb.group({
        street: ['', [Validators.required]],
        city: ['', [Validators.required]],
        state: ['', [Validators.required]],
        zipCode: ['', [Validators.required]],
        country: ['USA', [Validators.required]]
      }),
      emergencyContact: this.fb.group({
        name: ['', [Validators.required]],
        relationship: ['', [Validators.required]],
        phone: ['', [Validators.required]]
      })
    });
  }

  onCompanyChange(companyId: string): void {
    this.filteredDepartments = this.departments.filter(dept => dept.companyId === companyId);
    if (this.filteredDepartments.length > 0 && !this.isEdit) {
      this.employeeForm.patchValue({ departmentId: '' });
    }
  }

  onSubmit(): void {
    if (this.employeeForm.valid) {
      const formValue = this.employeeForm.value;
      this.dialogRef.close(formValue);
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.employeeForm.controls).forEach(key => {
      const control = this.employeeForm.get(key);
      if (control) {
        control.markAsTouched();

        if (control instanceof FormGroup) {
          Object.keys(control.controls).forEach(nestedKey => {
            const nestedControl = control.get(nestedKey);
            if (nestedControl) {
              nestedControl.markAsTouched();
            }
          });
        }
      }
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.employeeForm.get(fieldName);
    if (control && control.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (control && control.hasError('email')) {
      return 'Please enter a valid email address';
    }
    if (control && control.hasError('minlength')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${control.errors && control.errors['minlength'] ? control.errors['minlength'].requiredLength : 0} characters`;
    }
    return '';
  }

  getNestedErrorMessage(parentField: string, childField: string): string {
    const control = this.employeeForm.get(`${parentField}.${childField}`);
    if (control && control.hasError('required')) {
      return `${childField.charAt(0).toUpperCase() + childField.slice(1)} is required`;
    }
    return '';
  }
}
