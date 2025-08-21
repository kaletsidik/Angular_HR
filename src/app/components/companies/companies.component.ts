import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HrDatabaseService } from '../../services/hr-database.service';
import { Company } from '../../models/hr.models';
import { CompanyDialogComponent } from './company-dialog/company-dialog.component';

@Component({
  selector: 'app-companies',
  templateUrl: './companies.component.html',
  styleUrls: ['./companies.component.css']
})
export class CompaniesComponent implements OnInit {
  displayedColumns: string[] = ['name', 'industry', 'location', 'employees', 'founded', 'actions'];
  dataSource = new MatTableDataSource<Company>([]);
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
    this.loadCompanies();
    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;
    this.setupFilter();
  }

  setupFilter(): void {
    this.dataSource.filterPredicate = (data: Company, filter: string) => {
      const searchText = filter.toLowerCase();
      return data.name.toLowerCase().includes(searchText) ||
             data.industry.toLowerCase().includes(searchText) ||
             data.address.city.toLowerCase().includes(searchText) ||
             data.address.state.toLowerCase().includes(searchText);
    };
  }

  applyFilter(): void {
    this.dataSource.filter = this.searchTerm.trim().toLowerCase();
    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }

  loadCompanies(): void {
    this.loading = true;
    this.hrService.getCompanies().subscribe(
      response => {
        if (response.success) {
          this.dataSource.data = response.data as Company[];
        } else {
          this.showSnackBar('Failed to load companies', 'error');
        }
        this.loading = false;
      },
      error => {
        this.showSnackBar('Error loading companies', 'error');
        this.loading = false;
      }
    );
  }

  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CompanyDialogComponent, {
      width: '600px',
      data: { company: null, isEdit: false }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createCompany(result);
      }
    });
  }

  openEditDialog(company: Company): void {
    const dialogRef = this.dialog.open(CompanyDialogComponent, {
      width: '600px',
      data: { company: { ...company }, isEdit: true }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateCompany(company.id, result);
      }
    });
  }

  createCompany(companyData: Omit<Company, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.hrService.createCompany(companyData).subscribe(
      response => {
        if (response.success) {
          this.showSnackBar('Company created successfully', 'success');
          this.loadCompanies();
        } else {
          this.showSnackBar('Failed to create company', 'error');
        }
      },
      error => {
        this.showSnackBar('Error creating company', 'error');
      }
    );
  }

  updateCompany(id: string, companyData: Partial<Company>): void {
    this.hrService.updateCompany(id, companyData).subscribe(
      response => {
        if (response.success) {
          this.showSnackBar('Company updated successfully', 'success');
          this.loadCompanies();
        } else {
          this.showSnackBar('Failed to update company', 'error');
        }
      },
      error => {
        this.showSnackBar('Error updating company', 'error');
      }
    );
  }

  deleteCompany(company: Company): void {
    if (confirm(`Are you sure you want to delete ${company.name}?`)) {
      this.hrService.deleteCompany(company.id).subscribe(
        response => {
          if (response.success) {
            this.showSnackBar('Company deleted successfully', 'success');
            this.loadCompanies();
          } else {
            this.showSnackBar('Failed to delete company', 'error');
          }
        },
        error => {
          this.showSnackBar('Error deleting company', 'error');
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
