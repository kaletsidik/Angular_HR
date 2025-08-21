import { Component, OnInit, ViewChild } from '@angular/core';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';
import { MatDialog } from '@angular/material/dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { HrDatabaseService } from '../../services/hr-database.service';
import { Candidate, Company } from '../../models/hr.models';
import { CandidateDialogComponent } from './candidate-dialog/candidate-dialog.component';

@Component({
  selector: 'app-candidates',
  templateUrl: './candidates.component.html',
  styleUrls: ['./candidates.component.css']
})
export class CandidatesComponent implements OnInit {
  displayedColumns: string[] = ['name', 'appliedPosition', 'company', 'status', 'applicationDate', 'actions'];
  dataSource = new MatTableDataSource<Candidate>([]);
  companies: Company[] = [];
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
    this.dataSource.filterPredicate = (data: Candidate, filter: string) => {
      const searchText = filter.toLowerCase();
      const companyName = this.getCompanyName(data.companyId).toLowerCase();
      const fullName = (data.firstName + ' ' + data.lastName).toLowerCase();
      var composite = fullName + '|' + data.appliedPosition.toLowerCase() + '|' + data.status.toLowerCase() + '|' + companyName;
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
    this.hrService.getCandidates().subscribe(function(response) {
      // no-op for type
    });
    this.hrService.getCandidates().subscribe(response => {
      if (response.success) {
        this.dataSource.data = response.data as Candidate[];
      }
      this.loading = false;
    });

    this.hrService.getCompanies().subscribe(response => {
      if (response.success) {
        this.companies = response.data as Company[];
      }
    });
  }

  getCompanyName(companyId: string): string {
    const company = this.companies.find(function(c) { return c.id === companyId; });
    return company ? company.name : 'Unknown Company';
  }
 // Open the dialog to create a new candidate
  openCreateDialog(): void {
    const dialogRef = this.dialog.open(CandidateDialogComponent, {
      width: '750px',
      data: { candidate: null, isEdit: false, companies: this.companies }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createCandidate(result);
      }
    });
  }
  // Open the dialog to edit an existing candidate
  openEditDialog(candidate: Candidate): void {
    const dialogRef = this.dialog.open(CandidateDialogComponent, {
      width: '750px',
      data: { candidate: { ...candidate }, isEdit: true, companies: this.companies }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateCandidate(candidate.id, result);
      }
    });
  }
 
  // Call service to create a candidate; show a snackbar; reload table
  createCandidate(candidateData: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>): void {
    this.hrService.createCandidate(candidateData).subscribe(response => {
      if (response.success) {
        this.showSnackBar('Candidate created successfully', 'success');
        this.loadData();
      } else {
        this.showSnackBar('Failed to create candidate', 'error');
      }
    });
  }


  // Call service to update a candidate; show a snackbar; reload table
  updateCandidate(id: string, candidateData: Partial<Candidate>): void {
    this.hrService.updateCandidate(id, candidateData).subscribe(response => {
      if (response.success) {
        this.showSnackBar('Candidate updated successfully', 'success');
        this.loadData();
      } else {
        this.showSnackBar('Failed to update candidate', 'error');
      }
    });
  }

   // Confirm and then delete a candidate; show a snackbar; reload table
  deleteCandidate(candidate: Candidate): void {
    if (confirm('Are you sure you want to delete ' + candidate.firstName + ' ' + candidate.lastName + '?')) {
      this.hrService.deleteCandidate(candidate.id).subscribe(response => {
        if (response.success) {
          this.showSnackBar('Candidate deleted successfully', 'success');
          this.loadData();
        } else {
          this.showSnackBar('Failed to delete candidate', 'error');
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
