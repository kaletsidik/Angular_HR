import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { map } from 'rxjs/operators';
import { 
  Company, 
  Department, 
  Employee, 
  Candidate, 
  Salary, 
  CRUDResponse, 
  HRStats 
} from '../models/hr.models';

@Injectable({
  providedIn: 'root'
})

export class HrDatabaseService {
  private companies$ = new BehaviorSubject<Company[]>([]);
  private departments$ = new BehaviorSubject<Department[]>([]);
  private employees$ = new BehaviorSubject<Employee[]>([]);
  private candidates$ = new BehaviorSubject<Candidate[]>([]);
  private salaries$ = new BehaviorSubject<Salary[]>([]);

  constructor() {
    this.initializeData();
  }

  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`;
  }

  private initializeData(): void {
    // Sample Companies
    const company1: Company = {
      id: this.generateId(),
      name: "XOKA Technologies",
      industry: "Technology",
      website: "https://techcorp.com",
      email: "info@techcorp.com",
      phone: "+1251-90234566",
      address: {
        street: "123 Tech Street",
        city: "Addis Ababa",
        state: "Eth",
        zipCode: "1000",
        country: "Ethiopia"
      },
      foundedYear: 2010,
      employeeCount: 1000,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    const company2: Company = {
      id: this.generateId(),
      name: "Web Innovation Labs",
      industry: "Research & Development",
      website: "https://innovationlabs.com",
      email: "contact@innovationlabs.com",
      phone: "+1251-90234566",
      address: {
        street: "456 Innovation Ave",
        city: "Austin",
        state: "TX",
        zipCode: "73301",
        country: "USA"
      },
      foundedYear: 2015,
      employeeCount: 75,
      createdAt: new Date(),
      updatedAt: new Date()
    };

    this.companies$.next([company1, company2]);

    // Sample Departments
    const departments: Department[] = [
      {
        id: this.generateId(),
        name: "Engineering",
        description: "Software development and technical operations",
        companyId: company1.id,
        budget: 250,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: this.generateId(),
        name: "Human Resources",
        description: "Employee relations and talent management",
        companyId: company1.id,
        budget: 800,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: this.generateId(),
        name: "Marketing",
        description: "Brand promotion and customer acquisition",
        companyId: company1.id,
        budget: 120,
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: this.generateId(),
        name: "Research",
        description: "Product research and development",
        companyId: company2.id,
        budget: 180,
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    this.departments$.next(departments);

    // Sample Employees
    const employees: Employee[] = [
      {
        id: this.generateId(),
        firstName: "Awoke",
        lastName: "Worket",
        email: "awoke.doe@techcorp.com",
        phone: "+1251-90234566",
        position: "Senior Software Engineer",
        departmentId: departments[0].id,
        companyId: company1.id,
        hireDate: new Date('2022-01-15'),
        status: 'active',
        address: {
          street: "789 Elm St",
          city: "Addis Ababa",
          state: "CA",
          zipCode: "1000",
          country: "Ethiopia"
        },
        emergencyContact: {
          name: "Elias Worket",
          relationship: "Brother",
          phone: "+1251-90234566"
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: this.generateId(),
        firstName: "Elias",
        lastName: "Bernabas",
        email: "bernabas.win@techcorp.com",
        phone: "+1251-90234566",
        position: "HR Manager",
        departmentId: departments[1].id,
        companyId: company1.id,
        hireDate: new Date('2021-08-10'),
        status: 'inactive',
        address: {
          street: "321 Oak Ave",
          city: "Addis Ababa",
          state: "CA",
          zipCode: "1000",
          country: "Ethiopia"
        },
        emergencyContact: {
          name: "Mike Wilson",
          relationship: "Brother",
          phone: "+1251-90234566"
        },
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: this.generateId(),
        firstName: "Alex",
        lastName: "Johnson",
        email: "alex.johnson@innovationlabs.com",
        phone: "+1251-90234566",
        position: "Research Scientist",
        departmentId: departments[3].id,
        companyId: company2.id,
        hireDate: new Date('2023-03-01'),
        status: 'active',
        address: {
          street: "654 Pine Rd",
          city: "Addis Ababa",
          state: "TX",
          zipCode: "1000",
          country: "Ethiopia"
        },
        emergencyContact: {
          name: "Sam Johnson",
          relationship: "Parent",
          phone: "+1251-90234566"
        },
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    this.employees$.next(employees);

    // Sample Candidates
    const candidates: Candidate[] = [
      {
        id: this.generateId(),
        firstName: "Awoke",
        lastName: "Worket",
        email: "emily.chen@email.com",
        phone: "+25-90234566",
        skills: ["React", "TypeScript", "Node.js", "AWS"],
        experience: 2,
        education: [{
          degree: "Bachelor of Computer Science",
          institution: "Addis Ababa University",
          graduationYear: 2025
        }],
        appliedPosition: "Frontend Developer",
        companyId: company1.id,
        status: 'interviewing',
        applicationDate: new Date('2024-01-15'),
        notes: "Strong technical skills, good cultural fit",
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: this.generateId(),
        firstName: "David",
        lastName: "Martinez",
        email: "david.martinez@email.com",
        phone: "+125-90234566",
        skills: ["Python", "Machine Learning", "Data Analysis", "TensorFlow"],
        experience: 6,
        education: [{
          degree: "PhD in Data Science",
          institution: "Stanford University",
          graduationYear: 2018
        }],
        appliedPosition: "Senior Data Scientist",
        companyId: company2.id,
        status: 'offered',
        applicationDate: new Date('2024-01-20'),
        notes: "Excellent research background",
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    this.candidates$.next(candidates);

    // Sample Salaries
    const salaries: Salary[] = [
      {
        id: this.generateId(),
        employeeId: employees[0].id,
        amount: 120,
        currency: "USD",
        frequency: 'yearly',
        effectiveDate: new Date('2022-01-15'),
        benefits: {
          healthInsurance: true,
          dentalInsurance: true,
          visionInsurance: true,
          retirement401k: true,
          paidTimeOff: 25
        },
        payrollSchedule: 'biweekly',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: this.generateId(),
        employeeId: employees[1].id,
        amount: 900,
        currency: "USD",
        frequency: 'yearly',
        effectiveDate: new Date('2021-08-10'),
        bonus: 100,
        benefits: {
          healthInsurance: true,
          dentalInsurance: true,
          visionInsurance: false,
          retirement401k: true,
          paidTimeOff: 20
        },
        payrollSchedule: 'biweekly',
        createdAt: new Date(),
        updatedAt: new Date()
      },
      {
        id: this.generateId(),
        employeeId: employees[2].id,
        amount: 1100,
        currency: "USD",
        frequency: 'yearly',
        effectiveDate: new Date('2023-03-01'),
        benefits: {
          healthInsurance: true,
          dentalInsurance: true,
          visionInsurance: true,
          retirement401k: true,
          paidTimeOff: 22
        },
        payrollSchedule: 'monthly',
        createdAt: new Date(),
        updatedAt: new Date()
      }
    ];

    this.salaries$.next(salaries);
  }

  // Companies CRUD
  getCompanies(): Observable<CRUDResponse<Company[]>> {
    return this.companies$.pipe(
      map(companies => ({
        data: companies,
        message: "Companies retrieved successfully",
        success: true
      }))
    );
  }

  getCompany(id: string): Observable<CRUDResponse<Company | null>> {
    return this.companies$.pipe(
      map(companies => {
        const company = companies.find(c => c.id === id);
        return {
          data: company || null,
          message: company ? "Company found" : "Company not found",
          success: !!company
        };
      })
    );
  }

  createCompany(company: Omit<Company, 'id' | 'createdAt' | 'updatedAt'>): Observable<CRUDResponse<Company>> {
    const newCompany: Company = {
      ...company,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const currentCompanies = this.companies$.value;
    this.companies$.next([...currentCompanies, newCompany]);
    
    return of({
      data: newCompany,
      message: "Company created successfully",
      success: true
    });
  }

  updateCompany(id: string, updates: Partial<Omit<Company, 'id' | 'createdAt'>>): Observable<CRUDResponse<Company | null>> {
    const currentCompanies = this.companies$.value;
    const index = currentCompanies.findIndex(c => c.id === id);
    
    if (index === -1) {
      return of({
        data: null,
        message: "Company not found",
        success: false
      });
    }
    
    const updatedCompany = {
      ...currentCompanies[index],
      ...updates,
      updatedAt: new Date()
    };
    
    const updatedCompanies = [...currentCompanies];
    updatedCompanies[index] = updatedCompany;
    this.companies$.next(updatedCompanies);
    
    return of({
      data: updatedCompany,
      message: "Company updated successfully",
      success: true
    });
  }

  deleteCompany(id: string): Observable<CRUDResponse<boolean>> {
    const currentCompanies = this.companies$.value;
    const filteredCompanies = currentCompanies.filter(c => c.id !== id);
    
    if (filteredCompanies.length === currentCompanies.length) {
      return of({
        data: false,
        message: "Company not found",
        success: false
      });
    }
    
    this.companies$.next(filteredCompanies);
    return of({
      data: true,
      message: "Company deleted successfully",
      success: true
    });
  }

  // Departments CRUD
  getDepartments(): Observable<CRUDResponse<Department[]>> {
    return this.departments$.pipe(
      map(departments => ({
        data: departments,
        message: "Departments retrieved successfully",
        success: true
      }))
    );
  }

  createDepartment(department: Omit<Department, 'id' | 'createdAt' | 'updatedAt'>): Observable<CRUDResponse<Department>> {
    const newDepartment: Department = {
      ...department,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const currentDepartments = this.departments$.value;
    this.departments$.next([...currentDepartments, newDepartment]);
    
    return of({
      data: newDepartment,
      message: "Department created successfully",
      success: true
    });
  }

  updateDepartment(id: string, updates: Partial<Omit<Department, 'id' | 'createdAt'>>): Observable<CRUDResponse<Department | null>> {
    const currentDepartments = this.departments$.value;
    const index = currentDepartments.findIndex(d => d.id === id);
    
    if (index === -1) {
      return of({
        data: null,
        message: "Department not found",
        success: false
      });
    }
    
    const updatedDepartment = {
      ...currentDepartments[index],
      ...updates,
      updatedAt: new Date()
    };
    
    const updatedDepartments = [...currentDepartments];
    updatedDepartments[index] = updatedDepartment;
    this.departments$.next(updatedDepartments);
    
    return of({
      data: updatedDepartment,
      message: "Department updated successfully",
      success: true
    });
  }

  deleteDepartment(id: string): Observable<CRUDResponse<boolean>> {
    const currentDepartments = this.departments$.value;
    const filteredDepartments = currentDepartments.filter(d => d.id !== id);
    
    if (filteredDepartments.length === currentDepartments.length) {
      return of({
        data: false,
        message: "Department not found",
        success: false
      });
    }
    
    this.departments$.next(filteredDepartments);
    return of({
      data: true,
      message: "Department deleted successfully",
      success: true
    });
  }

  // Employees CRUD
  getEmployees(): Observable<CRUDResponse<Employee[]>> {
    return this.employees$.pipe(
      map(employees => ({
        data: employees,
        message: "Employees retrieved successfully",
        success: true
      }))
    );
  }

  createEmployee(employee: Omit<Employee, 'id' | 'createdAt' | 'updatedAt'>): Observable<CRUDResponse<Employee>> {
    const newEmployee: Employee = {
      ...employee,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const currentEmployees = this.employees$.value;
    this.employees$.next([...currentEmployees, newEmployee]);
    
    return of({
      data: newEmployee,
      message: "Employee created successfully",
      success: true
    });
  }

  updateEmployee(id: string, updates: Partial<Omit<Employee, 'id' | 'createdAt'>>): Observable<CRUDResponse<Employee | null>> {
    const currentEmployees = this.employees$.value;
    const index = currentEmployees.findIndex(e => e.id === id);
    
    if (index === -1) {
      return of({
        data: null,
        message: "Employee not found",
        success: false
      });
    }
    
    const updatedEmployee = {
      ...currentEmployees[index],
      ...updates,
      updatedAt: new Date()
    };
    
    const updatedEmployees = [...currentEmployees];
    updatedEmployees[index] = updatedEmployee;
    this.employees$.next(updatedEmployees);
    
    return of({
      data: updatedEmployee,
      message: "Employee updated successfully",
      success: true
    });
  }

  deleteEmployee(id: string): Observable<CRUDResponse<boolean>> {
    const currentEmployees = this.employees$.value;
    const filteredEmployees = currentEmployees.filter(e => e.id !== id);
    
    if (filteredEmployees.length === currentEmployees.length) {
      return of({
        data: false,
        message: "Employee not found",
        success: false
      });
    }
    
    this.employees$.next(filteredEmployees);
    return of({
      data: true,
      message: "Employee deleted successfully",
      success: true
    });
  }

  // Candidates CRUD
  getCandidates(): Observable<CRUDResponse<Candidate[]>> {
    return this.candidates$.pipe(
      map(candidates => ({
        data: candidates,
        message: "Candidates retrieved successfully",
        success: true
      }))
    );
  }

  createCandidate(candidate: Omit<Candidate, 'id' | 'createdAt' | 'updatedAt'>): Observable<CRUDResponse<Candidate>> {
    const newCandidate: Candidate = {
      ...candidate,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const currentCandidates = this.candidates$.value;
    this.candidates$.next([...currentCandidates, newCandidate]);
    
    return of({
      data: newCandidate,
      message: "Candidate created successfully",
      success: true
    });
  }

  updateCandidate(id: string, updates: Partial<Omit<Candidate, 'id' | 'createdAt'>>): Observable<CRUDResponse<Candidate | null>> {
    const currentCandidates = this.candidates$.value;
    const index = currentCandidates.findIndex(c => c.id === id);
    
    if (index === -1) {
      return of({
        data: null,
        message: "Candidate not found",
        success: false
      });
    }
    
    const updatedCandidate = {
      ...currentCandidates[index],
      ...updates,
      updatedAt: new Date()
    };
    
    const updatedCandidates = [...currentCandidates];
    updatedCandidates[index] = updatedCandidate;
    this.candidates$.next(updatedCandidates);
    
    return of({
      data: updatedCandidate,
      message: "Candidate updated successfully",
      success: true
    });
  }

  deleteCandidate(id: string): Observable<CRUDResponse<boolean>> {
    const currentCandidates = this.candidates$.value;
    const filteredCandidates = currentCandidates.filter(c => c.id !== id);
    
    if (filteredCandidates.length === currentCandidates.length) {
      return of({
        data: false,
        message: "Candidate not found",
        success: false
      });
    }
    
    this.candidates$.next(filteredCandidates);
    return of({
      data: true,
      message: "Candidate deleted successfully",
      success: true
    });
  }

  // Salaries CRUD
  getSalaries(): Observable<CRUDResponse<Salary[]>> {
    return this.salaries$.pipe(
      map(salaries => ({
        data: salaries,
        message: "Salaries retrieved successfully",
        success: true
      }))
    );
  }

  createSalary(salary: Omit<Salary, 'id' | 'createdAt' | 'updatedAt'>): Observable<CRUDResponse<Salary>> {
    const newSalary: Salary = {
      ...salary,
      id: this.generateId(),
      createdAt: new Date(),
      updatedAt: new Date()
    };
    
    const currentSalaries = this.salaries$.value;
    this.salaries$.next([...currentSalaries, newSalary]);
    
    return of({
      data: newSalary,
      message: "Salary created successfully",
      success: true
    });
  }

  updateSalary(id: string, updates: Partial<Omit<Salary, 'id' | 'createdAt'>>): Observable<CRUDResponse<Salary | null>> {
    const currentSalaries = this.salaries$.value;
    const index = currentSalaries.findIndex(s => s.id === id);
    
    if (index === -1) {
      return of({
        data: null,
        message: "Salary not found",
        success: false
      });
    }
    
    const updatedSalary = {
      ...currentSalaries[index],
      ...updates,
      updatedAt: new Date()
    };
    
    const updatedSalaries = [...currentSalaries];
    updatedSalaries[index] = updatedSalary;
    this.salaries$.next(updatedSalaries);
    
    return of({
      data: updatedSalary,
      message: "Salary updated successfully",
      success: true
    });
  }

  deleteSalary(id: string): Observable<CRUDResponse<boolean>> {
    const currentSalaries = this.salaries$.value;
    const filteredSalaries = currentSalaries.filter(s => s.id !== id);
    
    if (filteredSalaries.length === currentSalaries.length) {
      return of({
        data: false,
        message: "Salary not found",
        success: false
      });
    }
    
    this.salaries$.next(filteredSalaries);
    return of({
      data: true,
      message: "Salary deleted successfully",
      success: true
    });
  }

  // Analytics and Statistics
  getHRStats(): Observable<CRUDResponse<HRStats>> {
    return this.employees$.pipe(
      map(employees => {
        const departments = this.departments$.value;
        const candidates = this.candidates$.value;
        const companies = this.companies$.value;
        const salaries = this.salaries$.value;

        const stats: HRStats = {
          totalEmployees: employees.length,
          totalDepartments: departments.length,
          totalCandidates: candidates.length,
          totalCompanies: companies.length,
          averageSalary: salaries.reduce((sum, salary) => sum + salary.amount, 0) / salaries.length || 0,
          activeApplications: candidates.filter(c => 
            c.status === 'applied' || c.status === 'screening' || c.status === 'interviewing'
          ).length
        };

        return {
          data: stats,
          message: "HR statistics retrieved successfully",
          success: true
        };
      })
    );
  }

  // Relationship queries
  getEmployeesByDepartment(departmentId: string): Observable<CRUDResponse<Employee[]>> {
    return this.employees$.pipe(
      map(employees => {
        const departmentEmployees = employees.filter(e => e.departmentId === departmentId);
        return {
          data: departmentEmployees,
          message: "Employees retrieved successfully",
          success: true
        };
      })
    );
  }

  getEmployeesByCompany(companyId: string): Observable<CRUDResponse<Employee[]>> {
    return this.employees$.pipe(
      map(employees => {
        const companyEmployees = employees.filter(e => e.companyId === companyId);
        return {
          data: companyEmployees,
          message: "Employees retrieved successfully",
          success: true
        };
      })
    );
  }

  getCandidatesByCompany(companyId: string): Observable<CRUDResponse<Candidate[]>> {
    return this.candidates$.pipe(
      map(candidates => {
        const companyCandidates = candidates.filter(c => c.companyId === companyId);
        return {
          data: companyCandidates,
          message: "Candidates retrieved successfully",
          success: true
        };
      })
    );
  }

  getSalaryByEmployee(employeeId: string): Observable<CRUDResponse<Salary | null>> {
    return this.salaries$.pipe(
      map(salaries => {
        const salary = salaries.find(s => s.employeeId === employeeId);
        return {
          data: salary || null,
          message: salary ? "Salary found" : "Salary not found",
          success: !!salary
        };
      })
    );
  }
}
