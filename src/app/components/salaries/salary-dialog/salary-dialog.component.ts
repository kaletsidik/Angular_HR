import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Salary, Employee } from '../../../models/hr.models';

export interface SalaryDialogData {
  salary: Salary | null;
  isEdit: boolean;
  employees: Employee[];
}

@Component({
  selector: 'app-salary-dialog',
  templateUrl: './salary-dialog.component.html',
  styleUrls: ['./salary-dialog.component.css']
})
export class SalaryDialogComponent implements OnInit {
  salaryForm: FormGroup;
  isEdit: boolean;
  employees: Employee[] = [];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<SalaryDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: SalaryDialogData
  ) {
    this.isEdit = data.isEdit;
    this.employees = data.employees || [];
    this.salaryForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data.salary) {
      var s = this.data.salary;
      this.salaryForm.patchValue({
        employeeId: s.employeeId,
        amount: s.amount,
        currency: s.currency,
        frequency: s.frequency,
        effectiveDate: s.effectiveDate,
        endDate: s.endDate || null,
        bonus: s.bonus || null,
        payrollSchedule: s.payrollSchedule,
        healthInsurance: s.benefits.healthInsurance,
        dentalInsurance: s.benefits.dentalInsurance,
        visionInsurance: s.benefits.visionInsurance,
        retirement401k: s.benefits.retirement401k,
        paidTimeOff: s.benefits.paidTimeOff
      });
    }
  }

  createForm(): FormGroup {
    return this.fb.group({
      employeeId: ['', Validators.required],
      amount: [0, [Validators.required, Validators.min(0)]],
      currency: ['USD', Validators.required],
      frequency: ['yearly', Validators.required],
      effectiveDate: [new Date(), Validators.required],
      endDate: [null],
      bonus: [null],
      payrollSchedule: ['biweekly', Validators.required],
      healthInsurance: [true],
      dentalInsurance: [true],
      visionInsurance: [true],
      retirement401k: [true],
      paidTimeOff: [20, [Validators.required, Validators.min(0)]]
    });
  }

  onSubmit(): void {
    if (this.salaryForm.valid) {
      var f = this.salaryForm.value;
      var value: any = {
        employeeId: f.employeeId,
        amount: f.amount,
        currency: f.currency,
        frequency: f.frequency,
        effectiveDate: f.effectiveDate,
        endDate: f.endDate,
        bonus: f.bonus,
        benefits: {
          healthInsurance: f.healthInsurance,
          dentalInsurance: f.dentalInsurance,
          visionInsurance: f.visionInsurance,
          retirement401k: f.retirement401k,
          paidTimeOff: f.paidTimeOff
        },
        payrollSchedule: f.payrollSchedule
      };
      this.dialogRef.close(value);
    } else {
      var controls = this.salaryForm.controls;
      for (var key in controls) {
        if (controls.hasOwnProperty(key)) {
          var control: any = controls[key];
          if (control && control.markAsTouched) {
            control.markAsTouched();
          }
        }
      }
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }
}
