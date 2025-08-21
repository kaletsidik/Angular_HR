import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HrDatabaseService } from '../../services/hr-database.service';
import { Salary, Employee } from '../../models/hr.models';
import { SalaryDialogComponent } from './salary-dialog/salary-dialog.component';

@Component({
  selector: 'app-salaries',
  templateUrl: './salaries.component.html',
  styleUrls: ['./salaries.component.css']
})
export class SalariesComponent implements OnInit {
  displayedColumns: string[] = ['employee', 'amount', 'currency', 'frequency', 'effectiveDate', 'actions'];
  dataSource = new MatTableDataSource<Salary>([]);
  employees: Employee[] = [];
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
    this.dataSource.filterPredicate = (data: Salary, filter: string) => {
      const searchText = filter.toLowerCase();
      const employeeName = this.getEmployeeName(data.employeeId).toLowerCase();
      const composite = employeeName + '|' + data.currency.toLowerCase() + '|' + data.frequency.toLowerCase();
      return composite.indexOf(searchText) !== -1;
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
    this.hrService.getSalaries().subscribe(response => {
      if (response.success) {
        this.dataSource.data = response.data as Salary[];
      }
    });

    this.hrService.getEmployees().subscribe(response => {
      if (response.success) {
        this.employees = response.data as Employee[];
      }
      this.loading = false;
    });
  }

  getEmployeeName(employeeId: string): string {
    const emp = this.employees.find(function(e) { return e.id === employeeId; });
    return emp ? (emp.firstName + ' ' + emp.lastName) : 'Unknown Employee';
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(SalaryDialogComponent, {
      width: '700px',
      data: { salary: null, isEdit: false, employees: this.employees }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createSalary(result);
      }
    });
  }

  openEditDialog(salary: Salary): void {
    const dialogRef = this.dialog.open(SalaryDialogComponent, {
      width: '700px',
      data: { salary: { ...salary }, isEdit: true, employees: this.employees }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateSalary(salary.id, result);
      }
    });
  }

  createSalary(salaryData: any): void {
    this.hrService.createSalary(salaryData).subscribe(response => {
      if (response.success) {
        this.showSnackBar('Salary created successfully', 'success');
        this.loadData();
      } else {
        this.showSnackBar('Failed to create salary', 'error');
      }
    });
  }

  updateSalary(id: string, salaryData: any): void {
    this.hrService.updateSalary(id, salaryData).subscribe(response => {
      if (response.success) {
        this.showSnackBar('Salary updated successfully', 'success');
        this.loadData();
      } else {
        this.showSnackBar('Failed to update salary', 'error');
      }
    });
  }

  deleteSalary(salary: Salary): void {
    if (confirm('Are you sure you want to delete this salary record?')) {
      this.hrService.deleteSalary(salary.id).subscribe(response => {
        if (response.success) {
          this.showSnackBar('Salary deleted successfully', 'success');
          this.loadData();
        } else {
          this.showSnackBar('Failed to delete salary', 'error');
        }
      });
    }
  }

  private showSnackBar(message: string, type: 'success' | 'error'): void {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      panelClass: type === 'success' ? 'success-snackbar' : 'error-snackbar'
    });
  }
}
