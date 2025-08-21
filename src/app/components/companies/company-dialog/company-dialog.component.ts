import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Company } from '../../../models/hr.models';

export interface CompanyDialogData {
  company: Company | null;
  isEdit: boolean;
}

@Component({
  selector: 'app-company-dialog',
  templateUrl: './company-dialog.component.html',
  styleUrls: ['./company-dialog.component.css']
})
export class CompanyDialogComponent implements OnInit {
  companyForm: FormGroup;
  isEdit: boolean;

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<CompanyDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: CompanyDialogData
  ) {
    this.isEdit = data.isEdit;
    this.companyForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data.company) {
      this.companyForm.patchValue(this.data.company);
    }
  }

  createForm(): FormGroup {
    return this.fb.group({
      name: ['', [Validators.required, Validators.minLength(2)]],
      industry: ['', [Validators.required]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      website: [''],
      address: this.fb.group({
        street: ['', [Validators.required]],
        city: ['', [Validators.required]],
        state: ['', [Validators.required]],
        zipCode: ['', [Validators.required]],
        country: ['USA', [Validators.required]]
      }),
      foundedYear: [new Date().getFullYear(), [
        Validators.required,
        Validators.min(1800),
        Validators.max(new Date().getFullYear())
      ]],
      employeeCount: [0, [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit(): void {
    if (this.companyForm.valid) {
      const formValue = this.companyForm.value;
      this.dialogRef.close(formValue);
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  private markFormGroupTouched(): void {
    Object.keys(this.companyForm.controls).forEach(key => {
      const control = this.companyForm.get(key);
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
    const control = this.companyForm.get(fieldName);
    if (control && control.hasError('required')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} is required`;
    }
    if (control && control.hasError('email')) {
      return 'Please enter a valid email address';
    }
    if (control && control.hasError('minlength')) {
      return `${fieldName.charAt(0).toUpperCase() + fieldName.slice(1)} must be at least ${control.errors && control.errors['minlength'] ? control.errors['minlength'].requiredLength : 0} characters`;
    }
    if (control && control.hasError('min')) {
      return `Value must be greater than ${control.errors && control.errors['min'] ? control.errors['min'].min : 0}`;
    }
    if (control && control.hasError('max')) {
      return `Value must be less than ${control.errors && control.errors['max'] ? control.errors['max'].max : 0}`;
    }
    return '';
  }

  getNestedErrorMessage(parentField: string, childField: string): string {
    const control = this.companyForm.get(`${parentField}.${childField}`);
    if (control && control.hasError('required')) {
      return `${childField.charAt(0).toUpperCase() + childField.slice(1)} is required`;
    }
    return '';
  }
}
