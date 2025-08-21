import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, FormArray } from '@angular/forms';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { Candidate, Company, Education } from '../../../models/hr.models';

export interface CandidateDialogData {
  candidate: Candidate | null;
  isEdit: boolean;
  companies: Company[];
}

@Component({
  selector: 'app-candidate-dialog',
  templateUrl: './candidate-dialog.component.html',
  styleUrls: ['./candidate-dialog.component.css']
})
export class CandidateDialogComponent implements OnInit {
  candidateForm: FormGroup;
  isEdit: boolean;
  companies: Company[] = [];

  constructor(
    private fb: FormBuilder,
    public dialogRef: MatDialogRef<CandidateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: CandidateDialogData
  ) {
    this.isEdit = data.isEdit;
    this.companies = data.companies || [];
    this.candidateForm = this.createForm();
  }

  ngOnInit(): void {
    if (this.isEdit && this.data.candidate) {
      var c = this.data.candidate;
      this.candidateForm.patchValue({
        firstName: c.firstName,
        lastName: c.lastName,
        email: c.email,
        phone: c.phone,
        resume: c.resume || '',
        linkedinUrl: c.linkedinUrl || '',
        experience: c.experience,
        appliedPosition: c.appliedPosition,
        companyId: c.companyId,
        status: c.status,
        applicationDate: c.applicationDate,
        notes: c.notes || ''
      });
      // skills
      if (c.skills && c.skills.length) {
        for (var i = 0; i < c.skills.length; i++) {
          this.addSkill(c.skills[i]);
        }
      }
      // education
      if (c.education && c.education.length) {
        for (var j = 0; j < c.education.length; j++) {
          this.addEducation(c.education[j]);
        }
      }
    }
  }

  createForm(): FormGroup {
    return this.fb.group({
      firstName: ['', [Validators.required, Validators.minLength(2)]],
      lastName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      phone: ['', [Validators.required]],
      resume: [''],
      linkedinUrl: [''],
      skills: this.fb.array([]),
      experience: [0, [Validators.required, Validators.min(0)]],
      education: this.fb.array([]),
      appliedPosition: ['', [Validators.required]],
      companyId: ['', [Validators.required]],
      status: ['applied', [Validators.required]],
      applicationDate: [new Date(), [Validators.required]],
      notes: ['']
    });
  }

  get skills(): FormArray { return this.candidateForm.get('skills') as FormArray; }
  get education(): FormArray { return this.candidateForm.get('education') as FormArray; }

  addSkill(value?: string): void {
    this.skills.push(this.fb.control(value || '', Validators.required));
  }

  removeSkill(index: number): void {
    this.skills.removeAt(index);
  }

  addEducation(value?: Education): void {
    this.education.push(this.fb.group({
      degree: [value ? value.degree : '', Validators.required],
      institution: [value ? value.institution : '', Validators.required],
      graduationYear: [value ? value.graduationYear : new Date().getFullYear(), [Validators.required, Validators.min(1900)]]
    }));
  }

  removeEducation(index: number): void {
    this.education.removeAt(index);
  }

  onSubmit(): void {
    if (this.candidateForm.valid) {
      var formValue = this.candidateForm.value;
      this.dialogRef.close(formValue);
    } else {
      this.markFormGroupTouched();
    }
  }

  onCancel(): void {
    this.dialogRef.close();
  }

  private markFormGroupTouched(): void {
    var controls = this.candidateForm.controls;
    for (var key in controls) {
      if (controls.hasOwnProperty(key)) {
        var control: any = controls[key];
        if (control && control.markAsTouched) {
          control.markAsTouched();
        }
        if (control && control.controls) {
          var children = control.controls;
          for (var childKey in children) {
            if (children.hasOwnProperty(childKey)) {
              var child = children[childKey];
              if (child && child.markAsTouched) {
                child.markAsTouched();
              }
            }
          }
        }
      }
    }
  }
}
