import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Department, Company } from '../../../models/hr.models';

export interface DepartmentDialogData {
  department: Department | null;
  isEdit: boolean;
  companies: Company[];
}

@Component({
  selector: 'app-department-dialog',
  templateUrl: './department-dialog.component.html',
  styleUrls: ['./department-dialog.component.css']
})
export class DepartmentDialogComponent implements OnInit {
  departmentForm: FormGroup;
  isEdit: boolean;
  companies: Company[] = [];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<DepartmentDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: DepartmentDialogData
  ) {
    this.isEdit = data.isEdit;
    this.companies = data.companies;
    this.departmentForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data.department) {
      this.departmentForm.patchValue(this.data.department);
    }
  }

  createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      description: ['', [Validators.required, Validators.minLength(10)]],
      companyId: ['', [Validators.required]],
      budget: [0, [Validators.required, Validators.min(0)]],
      managerId: ['']
    });
  }

  onSubmit(): void {
    if (this.departmentForm.valid) {
      const formValue = this.departmentForm.value;
      this.dialogRef.close(formValue);
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.departmentForm.controls).forEach(key => {
      const control = this.departmentForm.get(key);
      if (control) {
        control.markAsTouched();
      }
    });
  }

  getErrorMessage(fieldName: string): string {
    const control = this.departmentForm.get(fieldName);
    if (control && control.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (control && control.hasError('minlength')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${control.errors && control.errors['minlength'] ? control.errors['minlength'].requiredLength : 0} characters`;
    }
    if (control && control.hasError('min')) {
      return `Value must be greater than ${control.errors && control.errors['min'] ? control.errors['min'].min : 0}`;
    }
    return '';
  }
}
