// Represents a physical address
export interface Address {
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
}

// Represents an employee's emergency contact person
export interface EmergencyContact {
  name: string;
  relationship: string;
  phone: string;
}

// Represents an educational qualification
export interface Education {
  degree: string;
  institution: string;
  graduationYear: number;
}

// Represents employee benefits
export interface Benefits {
  healthInsurance: boolean;
  dentalInsurance: boolean;
  visionInsurance: boolean;
  retirement401k: boolean;
  paidTimeOff: number;
}

// Represents a company in the HR system
export interface Company {
  id: string;
  name: string;
  industry: string;
  website?: string;
  email: string;
  phone: string;
  address: Address;
  foundedYear: number;
  employeeCount: number;
  createdAt: Date;
  updatedAt: Date;
}

// Represents a department within a company
export interface Department {
  id: string;
  name: string;
  description: string;
  managerId?: string;
  companyId: string;
  budget: number;
  createdAt: Date;
  updatedAt: Date;
}

// Represents an employee in the HR system
export interface Employee {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  position: string;
  departmentId: string;
  companyId: string;
  managerId?: string;
  hireDate: Date;
  status: 'active' | 'inactive' | 'terminated';
  address: Address;
  emergencyContact: EmergencyContact;
  createdAt: Date;
  updatedAt: Date;
}

// Represents a candidate applying for a job 
export interface Candidate {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resume?: string;
  linkedinUrl?: string;
  skills: string[];
  experience: number;
  education: Education[];
  appliedPosition: string;
  companyId: string;
  status: 'applied' | 'screening' | 'interviewing' | 'offered' | 'hired' | 'rejected';
  applicationDate: Date;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Represents an employee's salary and payroll info
export interface Salary {
  id: string;
  employeeId: string;
  amount: number;
  currency: string;
  frequency: 'hourly' | 'monthly' | 'yearly';
  effectiveDate: Date;
  endDate?: Date;
  bonus?: number;
  benefits: Benefits;
  payrollSchedule: 'weekly' | 'biweekly' | 'monthly';
  createdAt: Date;
  updatedAt: Date;
}

export interface HRStats {
  totalEmployees: number;
  totalDepartments: number;
  totalCandidates: number;
  totalCompanies: number;
  averageSalary: number;
  activeApplications: number;
}

export interface CRUDResponse<T> {
  data: T | T[];
  message: string;
  success: boolean;
}
