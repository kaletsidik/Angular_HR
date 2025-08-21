import { Component, OnInit } from '@angular/core';
import { HrDatabaseService } from '../../services/hr-database.service';
import { HRStats, Employee, Candidate, Company } from '../../models/hr.models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {
  stats: HRStats | null = null;
  recentEmployees: Employee[] = [];
  recentCandidates: Candidate[] = [];
  companies: Company[] = [];
  loading = true;

  statCards = [
    {
      title: 'Total Employees',
      value: 0,
      icon: 'people',
      color: 'primary'
    },
    {
      title: 'Total Companies',
      value: 0,
      icon: 'business',
      color: 'accent'
    },
    {
      title: 'Active Candidates',
      value: 0,
      icon: 'person_add',
      color: 'warn'
    },
    {
      title: 'Total Departments',
      value: 0,
      icon: 'corporate_fare',
      color: 'primary'
    }
  ];

  constructor(private hrService: HrDatabaseService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    this.hrService.getHRStats().subscribe(statsRes => {
      if (statsRes.success) {
        this.stats = statsRes.data as HRStats;
        this.updateStatCards();
      }
    });

    this.hrService.getEmployees().subscribe(employeesRes => {
      if (employeesRes.success) {
        const employees = employeesRes.data as Employee[];
        this.recentEmployees = employees.slice(-3);
      }
    });

    this.hrService.getCandidates().subscribe(candidatesRes => {
      if (candidatesRes.success) {
        const candidates = candidatesRes.data as Candidate[];
        this.recentCandidates = candidates.slice(-3);
      }
    });

    this.hrService.getCompanies().subscribe(companiesRes => {
      if (companiesRes.success) {
        this.companies = companiesRes.data as Company[];
      }
      this.loading = false;
    });
  }

  updateStatCards(): void {
    if (this.stats) {
      this.statCards[0].value = this.stats.totalEmployees;
      this.statCards[1].value = this.stats.totalCompanies;
      this.statCards[2].value = this.stats.activeApplications;
      this.statCards[3].value = this.stats.totalDepartments;
    }
  }

  getCompanyName(companyId: string): string {
    const company = this.companies.find(c => c.id === companyId);
    return company ? company.name : 'Unknown';
  }

  getStatusColor(status: string): string {
    const statusColors: { [key: string]: string } = {
      'active': 'primary',
      'inactive': 'accent',
      'terminated': 'warn',
      'applied': 'primary',
      'screening': 'accent',
      'interviewing': 'warn',
      'offered': 'primary',
      'hired': 'primary',
      'rejected': 'warn'
    };
    return statusColors[status] || 'primary';
  }
}
