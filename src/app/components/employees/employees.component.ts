import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HrDatabaseService } from '../../services/hr-database.service';
import { Employee, Company, Department } from '../../models/hr.models';
import { EmployeeDialogComponent } from './employee-dialog/employee-dialog.component';

@Component({
  selector: 'app-employees',
  templateUrl: './employees.component.html',
  styleUrls: ['./employees.component.css']
})
export class EmployeesComponent implements OnInit {
  displayedColumns: string[] = ['name', 'position', 'department', 'company', 'hireDate', 'status', 'actions'];
  dataSource = new MatTableDataSource<Employee>([]);
  companies: Company[] = [];
  departments: Department[] = [];
  loading = true;
  searchTerm = '';
  statusFilter = 'all';

  @ViewChild(MatPaginator, { static: true }) paginator!: MatPaginator;
  @ViewChild(MatSort, { static: true }) sort!: MatSort;

  constructor(
    private hrService: HrDatabaseService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadData();
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.setupFilter();
  }

  setupFilter(): void {
    this.dataSource.filterPredicate = (data: Employee, filter: string) => {
      const searchText = filter.toLowerCase();
      const companyName = this.getCompanyName(data.companyId).toLowerCase();
      const departmentName = this.getDepartmentName(data.departmentId).toLowerCase();
      const fullName = `${data.firstName} ${data.lastName}`.toLowerCase();
      const matchesStatus = this.statusFilter === 'all' || data.status === this.statusFilter;
      
      const matchesSearch = fullName.includes(searchText) ||
                           data.position.toLowerCase().includes(searchText) ||
                           data.email.toLowerCase().includes(searchText) ||
                           companyName.includes(searchText) ||
                           departmentName.includes(searchText) ||
                           data.status.toLowerCase().includes(searchText);
      
      return matchesSearch && matchesStatus;
    };
  }

  applyFilter(): void {
    // Only use the text input as the filter string; status is handled separately
    this.dataSource.filter = this.searchTerm.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  onStatusFilterChange(): void {
    this.applyFilter();
  }

  loadData(): void {
    this.loading = true;
    this.hrService.getEmployees().subscribe(
      response => {
        if (response.success) {
          this.dataSource.data = response.data as Employee[];
        }
      }
    );

    this.hrService.getCompanies().subscribe(
      response => {
        if (response.success) {
          this.companies = response.data as Company[];
        }
      }
    );

    this.hrService.getDepartments().subscribe(
      response => {
        if (response.success) {
          this.departments = response.data as Department[];
        }
        this.loading = false;
      }
    );
  }

  getCompanyName(companyId: string): string {
    const company = this.companies.find(c => c.id === companyId);
    return company ? company.name : 'Unknown Company';
  }

  getDepartmentName(departmentId: string): string {
    const department = this.departments.find(d => d.id === departmentId);
    return department ? department.name : 'Unknown Department';
  }

  getStatusClass(status: string): string {
    const statusClasses: { [key: string]: string } = {
      'active': 'status-active',
      'inactive': 'status-inactive', 
      'terminated': 'status-terminated'
    };
    return statusClasses[status] || 'status-active';
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '700px',
      data: { 
        employee: null, 
        isEdit: false, 
        companies: this.companies,
        departments: this.departments 
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createEmployee(result);
      }
    });
  }

  openEditDialog(employee: Employee): void {
    const dialogRef = this.dialog.open(EmployeeDialogComponent, {
      width: '700px',
      data: { 
        employee: { ...employee }, 
        isEdit: true,
        companies: this.companies,
        departments: this.departments 
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateEmployee(employee.id, result);
      }
    });
  }

  createEmployee(employeeData: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.hrService.createEmployee(employeeData).subscribe(
      response => {
        if (response.success) {
          this.showSnackBar('Employee created successfully', 'success');
          this.loadData();
        } else {
          this.showSnackBar('Failed to create employee', 'error');
        }
      }
    );
  }

  updateEmployee(id: string, employeeData: Partial<Employee>): void {
    this.hrService.updateEmployee(id, employeeData).subscribe(
      response => {
        if (response.success) {
          this.showSnackBar('Employee updated successfully', 'success');
          this.loadData();
        } else {
          this.showSnackBar('Failed to update employee', 'error');
        }
      }
    );
  }

  deleteEmployee(employee: Employee): void {
    if (confirm(`Are you sure you want to delete ${employee.firstName} ${employee.lastName}?`)) {
      this.hrService.deleteEmployee(employee.id).subscribe(
        response => {
          if (response.success) {
            this.showSnackBar('Employee deleted successfully', 'success');
            this.loadData();
          } else {
            this.showSnackBar('Failed to delete employee', 'error');
          }
        }
      );
    }
  }

  private showSnackBar(message: string, type: 'success' | 'error'): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: type === 'success' ? 'success-snackbar' : 'error-snackbar'
    });
  }
}
