import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HrDatabaseService } from '../../services/hr-database.service';
import { Department, Company } from '../../models/hr.models';
import { DepartmentDialogComponent } from './department-dialog/department-dialog.component';

@Component({
  selector: 'app-departments',
  templateUrl: './departments.component.html',
  styleUrls: ['./departments.component.css']
})
export class DepartmentsComponent implements OnInit {
  displayedColumns: string[] = ['name', 'description', 'company', 'budget', 'actions'];
  dataSource = new MatTableDataSource<Department>([]);
  companies: Company[] = [];
  loading = true;
  searchTerm = '';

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
    this.dataSource.filterPredicate = (data: Department, filter: string) => {
      const searchText = filter.toLowerCase();
      const companyName = this.getCompanyName(data.companyId).toLowerCase();
      return data.name.toLowerCase().includes(searchText) ||
             data.description.toLowerCase().includes(searchText) ||
             companyName.includes(searchText);
    };
  }

  applyFilter(): void {
    this.dataSource.filter = this.searchTerm.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  loadData(): void {
    this.loading = true;
    this.hrService.getDepartments().subscribe(
      response => {
        if (response.success) {
          this.dataSource.data = response.data as Department[];
        }
      }
    );

    this.hrService.getCompanies().subscribe(
      response => {
        if (response.success) {
          this.companies = response.data as Company[];
        }
        this.loading = false;
      }
    );
  }

  getCompanyName(companyId: string): string {
    const company = this.companies.find(c => c.id === companyId);
    return company ? company.name : 'Unknown Company';
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(DepartmentDialogComponent, {
      width: '500px',
      data: { department: null, isEdit: false, companies: this.companies }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createDepartment(result);
      }
    });
  }

  openEditDialog(department: Department): void {
    const dialogRef = this.dialog.open(DepartmentDialogComponent, {
      width: '500px',
      data: { department: { ...department }, isEdit: true, companies: this.companies }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateDepartment(department.id, result);
      }
    });
  }

  createDepartment(departmentData: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.hrService.createDepartment(departmentData).subscribe(
      response => {
        if (response.success) {
          this.showSnackBar('Department created successfully', 'success');
          this.loadData();
        } else {
          this.showSnackBar('Failed to create department', 'error');
        }
      }
    );
  }

  updateDepartment(id: string, departmentData: Partial<Department>): void {
    this.hrService.updateDepartment(id, departmentData).subscribe(
      response => {
        if (response.success) {
          this.showSnackBar('Department updated successfully', 'success');
          this.loadData();
        } else {
          this.showSnackBar('Failed to update department', 'error');
        }
      }
    );
  }

  deleteDepartment(department: Department): void {
    if (confirm(`Are you sure you want to delete ${department.name}?`)) {
      this.hrService.deleteDepartment(department.id).subscribe(
        response => {
          if (response.success) {
            this.showSnackBar('Department deleted successfully', 'success');
            this.loadData();
          } else {
            this.showSnackBar('Failed to delete department', 'error');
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
