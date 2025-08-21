import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

// Angular Material Modules
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDialogModule } from '@angular/material/dialog';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatTabsModule } from '@angular/material/tabs';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatExpansionModule } from '@angular/material/expansion';

// Import routing and main app component
import { AppRoutingModule } from './app-routing.module';          // App-level routing module
import { AppComponent } from './app.component';                   // Root component (entry point)

// Import feature components
import { DashboardComponent } from './components/dashboard/dashboard.component';
import { CompaniesComponent } from './components/companies/companies.component';
import { DepartmentsComponent } from './components/departments/departments.component';
import { EmployeesComponent } from './components/employees/employees.component';
import { CandidatesComponent } from './components/candidates/candidates.component';
import { SalariesComponent } from './components/salaries/salaries.component';
import { LoginComponent } from './components/login/login.component';

// Import dialog components (popups for CRUD operations)
import { CompanyDialogComponent } from './components/companies/company-dialog/company-dialog.component';
import { EmployeeDialogComponent } from './components/employees/employee-dialog/employee-dialog.component';
import { DepartmentDialogComponent } from './components/departments/department-dialog/department-dialog.component';
import { CandidateDialogComponent } from './components/candidates/candidate-dialog/candidate-dialog.component';
import { SalaryDialogComponent } from './components/salaries/salary-dialog/salary-dialog.component';

// Import directives (custom behaviors for elements)
import { HighlightDirective } from './directives/highlight.directive'; 
import { StatusColorDirective } from './directives/status-color.directive'; 

// Import services (business logic & API calls)
import { HrDatabaseService } from './services/hr-database.service';

@NgModule({
  declarations: [  // Components, directives, and pipes used inside this module
    AppComponent,
    DashboardComponent,
    CompaniesComponent,
    DepartmentsComponent,
    EmployeesComponent,
    CandidatesComponent,
    SalariesComponent,
    LoginComponent,
    CompanyDialogComponent,
    EmployeeDialogComponent,
    DepartmentDialogComponent,
    CandidateDialogComponent,
    SalaryDialogComponent,
    HighlightDirective,
    StatusColorDirective
  ],
  imports: [       // External Angular + third-party modules
    BrowserModule,
    BrowserAnimationsModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    AppRoutingModule,

    // Angular Material modules
    MatToolbarModule,
    MatSidenavModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatCardModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    MatFormFieldModule,
    MatSelectModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatDialogModule,
    MatSnackBarModule,
    MatChipsModule,
    MatCheckboxModule,
    MatTabsModule,
    MatProgressSpinnerModule,
    MatMenuModule,
    MatBadgeModule,
    MatExpansionModule
  ],
  entryComponents: [ // Components loaded dynamically (dialogs)
    CompanyDialogComponent,
    EmployeeDialogComponent,
    DepartmentDialogComponent,
    CandidateDialogComponent,
    SalaryDialogComponent
  ],
  providers: [
    HrDatabaseService
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
