# Angular 8 HR Management System

A comprehensive Human Resources Management System built with Angular 8, featuring full CRUD operations, beautiful Material Design UI, and advanced relationship management between HR entities.


### Beautiful Material Design UI
- Modern Angular Material components
- Responsive design for all screen sizes
- Professional navigation with sidebar layout
- Interactive tables with sorting and pagination
- Form validation with real-time feedback

### Entity Relationship Management
- Companies ↔ Departments (One-to-Many)
- Departments ↔ Employees (One-to-Many)
- Companies ↔ Candidates (One-to-Many)
- Employees ↔ Salaries (One-to-One)
- Dynamic filtering based on relationships

### Angular 8 Architecture
- **Services**: In-memory database service with RxJS Observables
- **Directives**: Custom highlight and status color directives
- **Components**: Modular component architecture
- **Forms**: Reactive forms with validation
- **Routing**: Angular Router with lazy loading support

## Getting Started

### Prerequisites
- Node.js (Recommended: 12–14 for Angular 8)
- NPM 6+
- Angular CLI 8.x

### Installation

1. **Install Angular CLI globally:**
   ```bash
   npm install -g @angular/cli@8
   ```

2. **Create new Angular 8 project:**
   ```bash
   ng new hr-management-angular8
   cd hr-management-angular8
   ```

3. **Add Angular Material:**
   ```bash
   ng add @angular/material@8
   ```
   - Choose a theme (Indigo/Pink recommended)
   - Set up global Angular Material typography styles: Yes

4. **Copy all provided files into your project structure:**
   ```
   src/app/
   ├── models/hr.models.ts
   ├── services/hr-database.service.ts :In-memory data (BehaviorSubject) + CRUD
               /auth.service.ts
   |__guards/auth.guard.ts    :Protects non-login routes       
   ├── directives/
   │   ├── highlight.directive.ts
   │   └── status-color.directive.ts
   ├── components/
   │   ├── dashboard/
   │   ├── companies/
   │   │   └── company-dialog/
   │   ├── departments/
   │   │   └── department-dialog/
   │   ├── employees/
   │   │   └── employee-dialog/
   │   ├── candidates/
   │   │   └── candidate-dialog/
   │   ├── salaries/
   │   │   └── salary-dialog/
   │  
   ├── app.module.ts
   ├── app-routing.module.ts
   ├── app.component.ts
   ├── app.component.html
   └── app.component.css
   ```

   ## Routes

- `/login` (public)
- `/dashboard` (guarded)
- `/companies` (guarded)
- `/departments` (guarded)
- `/employees` (guarded)
- `/candidates` (guarded)
- `/salaries` (guarded)
After successful login, you are redirected to the dashboard and the sidebar opens.


## **Install dependencies and run:**
   ```bash
   npm install
   ng serve
   ```

## **Open your browser:**
   Navigate to `http://localhost:4200`

 ### Demo Credentials
- Email: admin@hr.com
- Password: admin123

## Project Structure

```
src/app/
├── models/
│   └── hr.models.ts                    # TypeScript interfaces for all HR entities
├── services/
│   └── hr-database.service.ts          # In-memory database with CRUD operations
├── directives/
│   ├── highlight.directive.ts          # Row hover effects
│   └── status-color.directive.ts       # Dynamic status coloring
├���─ components/
│   ├── dashboard/                      # Dashboard with statistics
│   ├── companies/                      # Companies management
│   │   ├── companies.component.ts
│   │   ├── companies.component.html
│   │   ├── companies.component.css
│   │   └── company-dialog/             # Create/Edit company dialog
│   ├── departments/                    # Departments management
│   │   ├── departments.component.ts
│   │   ├── departments.component.html
│   │   ├── departments.component.css
│   │   └── department-dialog/          # Create/Edit department dialog
│   ├── employees/                      # Employees management
│   │   ├── employees.component.ts
│   │   ├── employees.component.html
│   │   ├── employees.component.css
│   │   └── employee-dialog/            # Create/Edit employee dialog
│   ├── candidates/                     # Candidates (placeholder)
│   ├── salaries/                       # Salaries (placeholder)
│   └── analytics/                      # Analytics (placeholder)
├── app.module.ts                       # Main application module
├── app-routing.module.ts               # Application routing
├── app.component.*                     # Root component with navigation
└── styles.css                         # Global styles
```

## Key Components

### Dashboard Component
- **Statistics Overview**: Total employees, companies, departments
- **Recent Activity**: Latest employees and candidates
- **Company Overview**: List of all companies with key metrics
- **Salary Analytics**: Average salary information

### Companies Component
- **CRUD Operations**: Full create, read, update, delete functionality
- **Search & Filter**: Real-time search by name, industry, location
- **Data Table**: Sortable columns with pagination
- **Relationship Display**: Employee count per company

### Departments Component
- **Company Association**: Departments linked to companies
- **Dynamic Filtering**: Departments filtered by selected company

### Employees Component
- **Comprehensive Forms**: Personal info, work details, address, emergency contact
- **Status Management**: Active, inactive, terminated status tracking
- **Company-Department Relationship**: Dynamic department filtering based on company selection
- **Advanced Search**: Multi-field search with status filtering

## Angular Services

### HrDatabaseService
```typescript
// Example usage
constructor(private hrService: HrDatabaseService) {}

// Get all companies
this.hrService.getCompanies().subscribe(response => {
  if (response.success) {
    this.companies = response.data;
  }
});

// Create new employee
this.hrService.createEmployee(employeeData).subscribe(response => {
  if (response.success) {
    console.log('Employee created:', response.data);
  }
});
```

## Custom Directives

### HighlightDirective
```html
<!-- Adds hover effects to table rows -->
<mat-row appHighlight></mat-row>
```

### StatusColorDirective
```html
<!-- Dynamic status coloring -->
<span [appStatusColor]="employee.status">{{ employee.status }}</span>
```

## Entity Relationships

### Data Flow
1. **Companies** contain multiple **Departments**
2. **Departments** contain multiple **Employees**
3. **Companies** can have multiple **Candidates**
4. **Employees** have associated **Salary** records

### Relationship Queries
```typescript
// Get employees by department
this.hrService.getEmployeesByDepartment(departmentId)

// Get employees by company
this.hrService.getEmployeesByCompany(companyId)

// Get salary by employee
this.hrService.getSalaryByEmployee(employeeId)
```

## UI Features

### Material Design Components Used
- **Navigation**: MatSidenav, MatToolbar, MatList
- **Data Display**: MatTable, MatPaginator, MatSort
- **Forms**: MatFormField, MatInput, MatSelect, MatDatepicker
- **Layout**: MatCard, MatExpansionPanel, MatTabs
- **Feedback**: MatSnackBar, MatDialog, MatProgressSpinner
- **Buttons**: MatButton, MatIconButton, MatFab

### Responsive Design
- Mobile-first approach
- Collapsible sidebar navigation
- Adaptive table layouts
- Touch-friendly interface

## Development Commands

```bash
# Development server
ng serve

# Production build
ng build --prod

# Run tests
ng test

# Run e2e tests
ng e2e

# Code linting
ng lint

# Generate new component
ng generate component components/new-component

# Generate new service
ng generate service services/new-service
```

## Sample Data

The application includes realistic sample data:
- **2 Companies**: Xoka Solutions, Web Innovation Labs
- **4 Departments**: Engineering, HR, Marketing, Research
- **3 Employees**: Awoke Worket, Elias bernabas, Alex Johnson
- **2 Candidates**: Awoke worket, David Martinez
- **3 Salary Records**: Linked to employees


### Technical Improvements
- State management with NgRx
- Real-time updates with WebSockets
- Offline support with Service Workers
- Internationalization (i18n)
- Advanced caching strategies
- Performance optimization

## 📋 Testing

The application includes:
- Unit tests for services and components
- Integration tests for workflows
- E2E tests for critical user journeys

Run tests with:
```bash
ng test           # Unit tests
ng e2e           # End-to-end tests
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/new-feature`
3. Commit your changes: `git commit -am 'Add new feature'`
4. Push to the branch: `git push origin feature/new-feature`
5. Submit a pull request


## Support

If you encounter any issues:
1. Check the console for error messages
2. Ensure all dependencies are properly installed
3. Verify Angular CLI version compatibility
4. Review the component module imports

##  Acknowledgments

- Angular Team for the amazing framework
- Angular Material team for beautiful components
- RxJS team for reactive programming patterns
- Community contributors and feedback

---
