(window["webpackJsonp"] = window["webpackJsonp"] || []).push([["main"],{

/***/ "./$$_lazy_route_resource lazy recursive":
/*!******************************************************!*\
  !*** ./$$_lazy_route_resource lazy namespace object ***!
  \******************************************************/
/*! no static exports found */
/***/ (function(module, exports) {

function webpackEmptyAsyncContext(req) {
	// Here Promise.resolve().then() is used instead of new Promise() to prevent
	// uncaught exception popping up in devtools
	return Promise.resolve().then(function() {
		var e = new Error("Cannot find module '" + req + "'");
		e.code = 'MODULE_NOT_FOUND';
		throw e;
	});
}
webpackEmptyAsyncContext.keys = function() { return []; };
webpackEmptyAsyncContext.resolve = webpackEmptyAsyncContext;
module.exports = webpackEmptyAsyncContext;
webpackEmptyAsyncContext.id = "./$$_lazy_route_resource lazy recursive";

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html":
/*!**************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html ***!
  \**************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<mat-sidenav-container class=\"sidenav-container\">\n  <!-- Sidenav -->\n  <mat-sidenav \n    #sidenav \n    [opened]=\"sidenavOpened\" \n    mode=\"side\" \n    class=\"sidenav\"\n    fixedInViewport=\"true\">\n    \n    <!-- Sidenav Header -->\n    <div class=\"sidenav-header\">\n      <mat-icon class=\"app-icon\">business_center</mat-icon>\n      <h2>HR Manager</h2>\n    </div>\n\n    <!-- Navigation Menu -->\n    <mat-nav-list>\n      <a mat-list-item \n         *ngFor=\"let item of navigationItems\" \n         [routerLink]=\"item.route\"\n         routerLinkActive=\"active-link\"\n         class=\"nav-item\">\n        <mat-icon matListIcon>{{ item.icon }}</mat-icon>\n        <span matLine>{{ item.name }}</span>\n      </a>\n    </mat-nav-list>\n\n    <!-- Sidenav Footer -->\n    <div class=\"sidenav-footer\">\n      <p>Built with Angular 8</p>\n      <p>& Material Design</p>\n    </div>\n  </mat-sidenav>\n\n  <!-- Main Content -->\n  <mat-sidenav-content class=\"main-content\">\n    <!-- Toolbar -->\n    <mat-toolbar color=\"primary\" class=\"toolbar\">\n      <button \n        mat-icon-button \n        (click)=\"toggleSidenav()\"\n        class=\"menu-button\">\n        <mat-icon>menu</mat-icon>\n      </button>\n      \n      <span class=\"toolbar-spacer\"></span>\n      \n      <span class=\"app-title\">{{ title }}</span>\n      \n      <span class=\"toolbar-spacer\"></span>\n\n      <button mat-icon-button [matMenuTriggerFor]=\"menu\">\n        <mat-icon>more_vert</mat-icon>\n      </button>\n      \n      <mat-menu #menu=\"matMenu\">\n        <button mat-menu-item>\n          <mat-icon>settings</mat-icon>\n          <span>Settings</span>\n        </button>\n        <button mat-menu-item>\n          <mat-icon>help</mat-icon>\n          <span>Help</span>\n        </button>\n      </mat-menu>\n    </mat-toolbar>\n\n    <!-- Page Content -->\n    <div class=\"page-content\">\n      <router-outlet></router-outlet>\n    </div>\n  </mat-sidenav-content>\n</mat-sidenav-container>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/analytics/analytics.component.html":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/analytics/analytics.component.html ***!
  \*****************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"analytics-container\">\n  <!-- Header -->\n  <div class=\"page-header\">\n    <div class=\"header-content\">\n      <div class=\"header-info\">\n        <h1>\n          <mat-icon class=\"header-icon\">analytics</mat-icon>\n          Analytics\n        </h1>\n        <p>HR reports and business insights</p>\n      </div>\n      <button mat-raised-button color=\"primary\" class=\"add-button\">\n        <mat-icon>assessment</mat-icon>\n        Generate Report\n      </button>\n    </div>\n  </div>\n\n  <!-- Placeholder Content -->\n  <mat-card class=\"placeholder-card\">\n    <mat-card-header>\n      <mat-card-title class=\"flex items-center\">\n        <mat-icon>analytics</mat-icon>\n        Analytics Dashboard\n      </mat-card-title>\n    </mat-card-header>\n    <mat-card-content class=\"placeholder-content\">\n      <div class=\"placeholder-icon\">\n        <mat-icon>analytics</mat-icon>\n      </div>\n      <h3>Analytics Page</h3>\n      <p>\n        This page will contain charts, graphs, and reports for HR analytics including employee metrics, \n        salary analytics, recruitment insights, departmental performance, and business intelligence dashboards \n        with data visualization features.\n      </p>\n      <button mat-raised-button color=\"accent\">\n        Continue Development\n      </button>\n    </mat-card-content>\n  </mat-card>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/candidates/candidate-dialog/candidate-dialog.component.html":
/*!******************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/candidates/candidate-dialog/candidate-dialog.component.html ***!
  \******************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"candidate-dialog\">\n  <h2 mat-dialog-title>Candidate Dialog</h2>\n  <mat-dialog-content>\n    <p>Candidate dialog form will be implemented here</p>\n  </mat-dialog-content>\n  <mat-dialog-actions>\n    <button mat-button>Cancel</button>\n    <button mat-raised-button color=\"primary\">Save</button>\n  </mat-dialog-actions>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/candidates/candidates.component.html":
/*!*******************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/candidates/candidates.component.html ***!
  \*******************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"candidates-container\">\n  <!-- Header -->\n  <div class=\"page-header\">\n    <div class=\"header-content\">\n      <div class=\"header-info\">\n        <h1>\n          <mat-icon class=\"header-icon\">person_add</mat-icon>\n          Candidates\n        </h1>\n        <p>Manage job candidates and recruitment pipeline</p>\n      </div>\n      <button mat-raised-button color=\"primary\" class=\"add-button\">\n        <mat-icon>add</mat-icon>\n        Add Candidate\n      </button>\n    </div>\n  </div>\n\n  <!-- Placeholder Content -->\n  <mat-card class=\"placeholder-card\">\n    <mat-card-header>\n      <mat-card-title class=\"flex items-center\">\n        <mat-icon>person_add</mat-icon>\n        Candidates Management\n      </mat-card-title>\n    </mat-card-header>\n    <mat-card-content class=\"placeholder-content\">\n      <div class=\"placeholder-icon\">\n        <mat-icon>person_add</mat-icon>\n      </div>\n      <h3>Candidates Page</h3>\n      <p>\n        This page will contain full CRUD operations for managing candidates and their application status. \n        Features will include candidate profiles, application tracking, interview scheduling, and status management.\n      </p>\n      <button mat-raised-button color=\"accent\">\n        Continue Development\n      </button>\n    </mat-card-content>\n  </mat-card>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/companies/companies.component.html":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/companies/companies.component.html ***!
  \*****************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"companies-container\">\n  <!-- Header -->\n  <div class=\"page-header\">\n    <div class=\"header-content\">\n      <div class=\"header-info\">\n        <h1>\n          <mat-icon class=\"header-icon\">business</mat-icon>\n          Companies\n        </h1>\n        <p>Manage your organization's companies</p>\n      </div>\n      <button mat-raised-button color=\"primary\" (click)=\"openCreateDialog()\" class=\"add-button\">\n        <mat-icon>add</mat-icon>\n        Add Company\n      </button>\n    </div>\n  </div>\n\n  <!-- Search and Filters -->\n  <mat-card class=\"search-card\">\n    <mat-card-content>\n      <div class=\"search-container\">\n        <mat-form-field appearance=\"outline\" class=\"search-field\">\n          <mat-label>Search companies</mat-label>\n          <input matInput \n                 [(ngModel)]=\"searchTerm\" \n                 (keyup)=\"applyFilter()\"\n                 placeholder=\"Search by name, industry, or location...\">\n          <mat-icon matSuffix>search</mat-icon>\n        </mat-form-field>\n        \n        <div class=\"search-info\">\n          <mat-chip-list>\n            <mat-chip color=\"primary\" selected>\n              {{ dataSource.filteredData.length }} companies\n            </mat-chip>\n          </mat-chip-list>\n        </div>\n      </div>\n    </mat-card-content>\n  </mat-card>\n\n  <!-- Companies Table -->\n  <mat-card class=\"table-card\">\n    <mat-card-header>\n      <mat-card-title>\n        <mat-icon>business</mat-icon>\n        Companies List\n      </mat-card-title>\n    </mat-card-header>\n    \n    <mat-card-content>\n      <div class=\"table-container\" *ngIf=\"!loading; else loadingTemplate\">\n        <mat-table [dataSource]=\"dataSource\" matSort class=\"companies-table\">\n          \n          <!-- Name Column -->\n          <ng-container matColumnDef=\"name\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Company</mat-header-cell>\n            <mat-cell *matCellDef=\"let company\">\n              <div class=\"company-cell\">\n                <div class=\"company-name\">{{ company.name }}</div>\n                <div class=\"company-contact\" *ngIf=\"company.website\">\n                  <mat-icon class=\"small-icon\">language</mat-icon>\n                  <a [href]=\"company.website\" target=\"_blank\" class=\"website-link\">\n                    Website\n                  </a>\n                </div>\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Industry Column -->\n          <ng-container matColumnDef=\"industry\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Industry</mat-header-cell>\n            <mat-cell *matCellDef=\"let company\">\n              <mat-chip-list>\n                <mat-chip color=\"accent\" selected>{{ company.industry }}</mat-chip>\n              </mat-chip-list>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Location Column -->\n          <ng-container matColumnDef=\"location\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Location</mat-header-cell>\n            <mat-cell *matCellDef=\"let company\">\n              <div class=\"location-cell\">\n                <mat-icon class=\"small-icon\">location_on</mat-icon>\n                {{ company.address.city }}, {{ company.address.state }}\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Employees Column -->\n          <ng-container matColumnDef=\"employees\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Employees</mat-header-cell>\n            <mat-cell *matCellDef=\"let company\">\n              <div class=\"employees-cell\">\n                <mat-icon class=\"small-icon\">people</mat-icon>\n                {{ company.employeeCount }}\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Founded Column -->\n          <ng-container matColumnDef=\"founded\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Founded</mat-header-cell>\n            <mat-cell *matCellDef=\"let company\">\n              <div class=\"founded-cell\">\n                <mat-icon class=\"small-icon\">event</mat-icon>\n                {{ company.foundedYear }}\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Actions Column -->\n          <ng-container matColumnDef=\"actions\">\n            <mat-header-cell *matHeaderCellDef>Actions</mat-header-cell>\n            <mat-cell *matCellDef=\"let company\">\n              <div class=\"actions-cell\">\n                <button mat-icon-button \n                        color=\"primary\" \n                        (click)=\"openEditDialog(company)\"\n                        matTooltip=\"Edit Company\">\n                  <mat-icon>edit</mat-icon>\n                </button>\n                <button mat-icon-button \n                        color=\"warn\" \n                        (click)=\"deleteCompany(company)\"\n                        matTooltip=\"Delete Company\">\n                  <mat-icon>delete</mat-icon>\n                </button>\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n          <mat-row *matRowDef=\"let row; columns: displayedColumns;\" \n                   [ngClass]=\"'table-row'\"\n                   appHighlight></mat-row>\n        </mat-table>\n\n        <!-- Paginator -->\n        <mat-paginator [pageSizeOptions]=\"[5, 10, 20]\" \n                       showFirstLastButtons\n                       class=\"table-paginator\">\n        </mat-paginator>\n      </div>\n    </mat-card-content>\n  </mat-card>\n</div>\n\n<!-- Loading Template -->\n<ng-template #loadingTemplate>\n  <div class=\"loading-container\">\n    <mat-spinner diameter=\"40\"></mat-spinner>\n    <p>Loading companies...</p>\n  </div>\n</ng-template>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/companies/company-dialog/company-dialog.component.html":
/*!*************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/companies/company-dialog/company-dialog.component.html ***!
  \*************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"company-dialog\">\n  <h2 mat-dialog-title>\n    <mat-icon>{{ isEdit ? 'edit' : 'add_business' }}</mat-icon>\n    {{ isEdit ? 'Edit Company' : 'Create New Company' }}\n  </h2>\n\n  <mat-dialog-content>\n    <form [formGroup]=\"companyForm\" class=\"company-form\">\n      \n      <!-- Basic Information -->\n      <div class=\"form-section\">\n        <h3>Basic Information</h3>\n        \n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Company Name</mat-label>\n            <input matInput formControlName=\"name\" required>\n            <mat-error>{{ getErrorMessage('name') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Industry</mat-label>\n            <input matInput formControlName=\"industry\" required>\n            <mat-error>{{ getErrorMessage('industry') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Email</mat-label>\n            <input matInput formControlName=\"email\" type=\"email\" required>\n            <mat-error>{{ getErrorMessage('email') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Phone</mat-label>\n            <input matInput formControlName=\"phone\" required>\n            <mat-error>{{ getErrorMessage('phone') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Website</mat-label>\n            <input matInput formControlName=\"website\" type=\"url\">\n            <mat-error>{{ getErrorMessage('website') }}</mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n\n      <!-- Address Information -->\n      <div class=\"form-section\" formGroupName=\"address\">\n        <h3>Address Information</h3>\n        \n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Street Address</mat-label>\n            <input matInput formControlName=\"street\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'street') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>City</mat-label>\n            <input matInput formControlName=\"city\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'city') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>State</mat-label>\n            <input matInput formControlName=\"state\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'state') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>ZIP Code</mat-label>\n            <input matInput formControlName=\"zipCode\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'zipCode') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Country</mat-label>\n            <input matInput formControlName=\"country\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'country') }}</mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n\n      <!-- Company Details -->\n      <div class=\"form-section\">\n        <h3>Company Details</h3>\n        \n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Founded Year</mat-label>\n            <input matInput formControlName=\"foundedYear\" type=\"number\" required>\n            <mat-error>{{ getErrorMessage('foundedYear') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Employee Count</mat-label>\n            <input matInput formControlName=\"employeeCount\" type=\"number\" required>\n            <mat-error>{{ getErrorMessage('employeeCount') }}</mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n    </form>\n  </mat-dialog-content>\n\n  <mat-dialog-actions align=\"end\">\n    <button mat-button (click)=\"onCancel()\" type=\"button\">\n      Cancel\n    </button>\n    <button mat-raised-button \n            color=\"primary\" \n            (click)=\"onSubmit()\"\n            [disabled]=\"companyForm.invalid\">\n      <mat-icon>{{ isEdit ? 'save' : 'add' }}</mat-icon>\n      {{ isEdit ? 'Update' : 'Create' }} Company\n    </button>\n  </mat-dialog-actions>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/dashboard/dashboard.component.html":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/dashboard/dashboard.component.html ***!
  \*****************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"dashboard-container\" *ngIf=\"!loading; else loadingTemplate\">\n  <!-- Welcome Header -->\n  <mat-card class=\"welcome-card\">\n    <mat-card-content>\n      <div class=\"welcome-content\">\n        <div class=\"welcome-text\">\n          <h1>Welcome to HR Manager</h1>\n          <p>Manage your organization's human resources efficiently with our comprehensive dashboard</p>\n        </div>\n        <mat-icon class=\"welcome-icon\">business_center</mat-icon>\n      </div>\n    </mat-card-content>\n  </mat-card>\n\n  <!-- Stats Grid -->\n  <div class=\"stats-grid\">\n    <mat-card *ngFor=\"let stat of statCards\" class=\"stat-card\" [ngClass]=\"'stat-card-' + stat.color\">\n      <mat-card-header>\n        <div mat-card-avatar class=\"stat-avatar\" [ngClass]=\"'avatar-' + stat.color\">\n          <mat-icon>{{ stat.icon }}</mat-icon>\n        </div>\n        <mat-card-title>{{ stat.title }}</mat-card-title>\n      </mat-card-header>\n      <mat-card-content>\n        <div class=\"stat-value\">{{ stat.value }}</div>\n        <div class=\"stat-description\">Active records</div>\n      </mat-card-content>\n    </mat-card>\n  </div>\n\n  <!-- Salary Overview -->\n  <mat-card class=\"salary-card\" *ngIf=\"stats\">\n    <mat-card-header>\n      <div mat-card-avatar class=\"salary-avatar\">\n        <mat-icon>attach_money</mat-icon>\n      </div>\n      <mat-card-title>Salary Overview</mat-card-title>\n    </mat-card-header>\n    <mat-card-content>\n      <div class=\"salary-amount\">${{ stats.averageSalary | number:'1.0-0' }}</div>\n      <p class=\"salary-description\">Average annual salary</p>\n    </mat-card-content>\n  </mat-card>\n\n  <!-- Recent Activity -->\n  <div class=\"activity-grid\">\n    <!-- Recent Employees -->\n    <mat-card class=\"activity-card\">\n      <mat-card-header>\n        <div mat-card-avatar class=\"activity-avatar employees-avatar\">\n          <mat-icon>people</mat-icon>\n        </div>\n        <mat-card-title>Recent Employees</mat-card-title>\n        <div class=\"header-spacer\"></div>\n        <button mat-raised-button color=\"primary\" routerLink=\"/employees\">View All</button>\n      </mat-card-header>\n      <mat-card-content>\n        <div class=\"activity-list\">\n          <div *ngFor=\"let employee of recentEmployees\" class=\"activity-item\">\n            <div class=\"activity-info\">\n              <div class=\"activity-name\">{{ employee.firstName }} {{ employee.lastName }}</div>\n              <div class=\"activity-detail\">{{ employee.position }}</div>\n              <div class=\"activity-company\">\n                <mat-icon class=\"small-icon\">business</mat-icon>\n                {{ getCompanyName(employee.companyId) }}\n              </div>\n            </div>\n            <mat-chip [color]=\"getStatusColor(employee.status)\" selected>\n              {{ employee.status }}\n            </mat-chip>\n          </div>\n        </div>\n      </mat-card-content>\n    </mat-card>\n\n    <!-- Recent Candidates -->\n    <mat-card class=\"activity-card\">\n      <mat-card-header>\n        <div mat-card-avatar class=\"activity-avatar candidates-avatar\">\n          <mat-icon>person_add</mat-icon>\n        </div>\n        <mat-card-title>Recent Candidates</mat-card-title>\n        <div class=\"header-spacer\"></div>\n        <button mat-raised-button color=\"accent\" routerLink=\"/candidates\">View All</button>\n      </mat-card-header>\n      <mat-card-content>\n        <div class=\"activity-list\">\n          <div *ngFor=\"let candidate of recentCandidates\" class=\"activity-item\">\n            <div class=\"activity-info\">\n              <div class=\"activity-name\">{{ candidate.firstName }} {{ candidate.lastName }}</div>\n              <div class=\"activity-detail\">{{ candidate.appliedPosition }}</div>\n              <div class=\"activity-company\">\n                <mat-icon class=\"small-icon\">business</mat-icon>\n                {{ getCompanyName(candidate.companyId) }}\n              </div>\n            </div>\n            <mat-chip [color]=\"getStatusColor(candidate.status)\" selected>\n              {{ candidate.status }}\n            </mat-chip>\n          </div>\n        </div>\n      </mat-card-content>\n    </mat-card>\n  </div>\n\n  <!-- Companies Overview -->\n  <mat-card class=\"companies-card\">\n    <mat-card-header>\n      <div mat-card-avatar class=\"companies-avatar\">\n        <mat-icon>business</mat-icon>\n      </div>\n      <mat-card-title>Companies Overview</mat-card-title>\n    </mat-card-header>\n    <mat-card-content>\n      <div class=\"companies-grid\">\n        <div *ngFor=\"let company of companies\" class=\"company-item\">\n          <div class=\"company-info\">\n            <h3>{{ company.name }}</h3>\n            <p class=\"company-industry\">{{ company.industry }}</p>\n            <div class=\"company-location\">\n              <mat-icon class=\"small-icon\">location_on</mat-icon>\n              {{ company.address.city }}, {{ company.address.state }}\n            </div>\n          </div>\n          <div class=\"company-stats\">\n            <mat-chip color=\"primary\" selected>\n              {{ company.employeeCount }} employees\n            </mat-chip>\n            <div class=\"company-founded\">\n              <mat-icon class=\"small-icon\">event</mat-icon>\n              Founded {{ company.foundedYear }}\n            </div>\n          </div>\n        </div>\n      </div>\n    </mat-card-content>\n  </mat-card>\n</div>\n\n<!-- Loading Template -->\n<ng-template #loadingTemplate>\n  <div class=\"loading-container\">\n    <mat-spinner diameter=\"50\"></mat-spinner>\n    <p>Loading dashboard data...</p>\n  </div>\n</ng-template>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/departments/department-dialog/department-dialog.component.html":
/*!*********************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/departments/department-dialog/department-dialog.component.html ***!
  \*********************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"department-dialog\">\n  <h2 mat-dialog-title>\n    <mat-icon>{{ isEdit ? 'edit' : 'add_business' }}</mat-icon>\n    {{ isEdit ? 'Edit Department' : 'Create New Department' }}\n  </h2>\n\n  <mat-dialog-content>\n    <form [formGroup]=\"departmentForm\" class=\"department-form\">\n      \n      <!-- Basic Information -->\n      <div class=\"form-section\">\n        <h3>Department Information</h3>\n        \n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Department Name</mat-label>\n            <input matInput formControlName=\"name\" required>\n            <mat-error>{{ getErrorMessage('name') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Description</mat-label>\n            <textarea matInput formControlName=\"description\" rows=\"3\" required></textarea>\n            <mat-error>{{ getErrorMessage('description') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Company</mat-label>\n            <mat-select formControlName=\"companyId\" required>\n              <mat-option *ngFor=\"let company of companies\" [value]=\"company.id\">\n                {{ company.name }}\n              </mat-option>\n            </mat-select>\n            <mat-error>{{ getErrorMessage('companyId') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Annual Budget</mat-label>\n            <input matInput formControlName=\"budget\" type=\"number\" min=\"0\" required>\n            <span matPrefix>$&nbsp;</span>\n            <mat-error>{{ getErrorMessage('budget') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Manager ID (Optional)</mat-label>\n            <input matInput formControlName=\"managerId\">\n            <mat-hint>Employee ID of the department manager</mat-hint>\n          </mat-form-field>\n        </div>\n      </div>\n    </form>\n  </mat-dialog-content>\n\n  <mat-dialog-actions align=\"end\">\n    <button mat-button (click)=\"onCancel()\" type=\"button\">\n      Cancel\n    </button>\n    <button mat-raised-button \n            color=\"primary\" \n            (click)=\"onSubmit()\"\n            [disabled]=\"departmentForm.invalid\">\n      <mat-icon>{{ isEdit ? 'save' : 'add' }}</mat-icon>\n      {{ isEdit ? 'Update' : 'Create' }} Department\n    </button>\n  </mat-dialog-actions>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/departments/departments.component.html":
/*!*********************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/departments/departments.component.html ***!
  \*********************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"departments-container\">\n  <!-- Header -->\n  <div class=\"page-header\">\n    <div class=\"header-content\">\n      <div class=\"header-info\">\n        <h1>\n          <mat-icon class=\"header-icon\">corporate_fare</mat-icon>\n          Departments\n        </h1>\n        <p>Manage company departments and organizational structure</p>\n      </div>\n      <button mat-raised-button color=\"primary\" (click)=\"openCreateDialog()\" class=\"add-button\">\n        <mat-icon>add</mat-icon>\n        Add Department\n      </button>\n    </div>\n  </div>\n\n  <!-- Search and Filters -->\n  <mat-card class=\"search-card\">\n    <mat-card-content>\n      <div class=\"search-container\">\n        <mat-form-field appearance=\"outline\" class=\"search-field\">\n          <mat-label>Search departments</mat-label>\n          <input matInput \n                 [(ngModel)]=\"searchTerm\" \n                 (keyup)=\"applyFilter()\"\n                 placeholder=\"Search by name, description, or company...\">\n          <mat-icon matSuffix>search</mat-icon>\n        </mat-form-field>\n        \n        <div class=\"search-info\">\n          <mat-chip-list>\n            <mat-chip color=\"primary\" selected>\n              {{ dataSource.filteredData.length }} departments\n            </mat-chip>\n          </mat-chip-list>\n        </div>\n      </div>\n    </mat-card-content>\n  </mat-card>\n\n  <!-- Departments Table -->\n  <mat-card class=\"table-card\">\n    <mat-card-header>\n      <mat-card-title>\n        <mat-icon>corporate_fare</mat-icon>\n        Departments List\n      </mat-card-title>\n    </mat-card-header>\n    \n    <mat-card-content>\n      <div class=\"table-container\" *ngIf=\"!loading; else loadingTemplate\">\n        <mat-table [dataSource]=\"dataSource\" matSort class=\"departments-table\">\n          \n          <!-- Name Column -->\n          <ng-container matColumnDef=\"name\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Department</mat-header-cell>\n            <mat-cell *matCellDef=\"let department\">\n              <div class=\"department-cell\">\n                <div class=\"department-name\">{{ department.name }}</div>\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Description Column -->\n          <ng-container matColumnDef=\"description\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Description</mat-header-cell>\n            <mat-cell *matCellDef=\"let department\">\n              <div class=\"description-cell\">{{ department.description }}</div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Company Column -->\n          <ng-container matColumnDef=\"company\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Company</mat-header-cell>\n            <mat-cell *matCellDef=\"let department\">\n              <div class=\"company-cell\">\n                <mat-icon class=\"small-icon\">business</mat-icon>\n                {{ getCompanyName(department.companyId) }}\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Budget Column -->\n          <ng-container matColumnDef=\"budget\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Budget</mat-header-cell>\n            <mat-cell *matCellDef=\"let department\">\n              <div class=\"budget-cell\">\n                <mat-icon class=\"small-icon\">attach_money</mat-icon>\n                {{ department.budget | currency }}\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Actions Column -->\n          <ng-container matColumnDef=\"actions\">\n            <mat-header-cell *matHeaderCellDef>Actions</mat-header-cell>\n            <mat-cell *matCellDef=\"let department\">\n              <div class=\"actions-cell\">\n                <button mat-icon-button \n                        color=\"primary\" \n                        (click)=\"openEditDialog(department)\"\n                        matTooltip=\"Edit Department\">\n                  <mat-icon>edit</mat-icon>\n                </button>\n                <button mat-icon-button \n                        color=\"warn\" \n                        (click)=\"deleteDepartment(department)\"\n                        matTooltip=\"Delete Department\">\n                  <mat-icon>delete</mat-icon>\n                </button>\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n          <mat-row *matRowDef=\"let row; columns: displayedColumns;\" \n                   [ngClass]=\"'table-row'\"\n                   appHighlight></mat-row>\n        </mat-table>\n\n        <!-- Paginator -->\n        <mat-paginator [pageSizeOptions]=\"[5, 10, 20]\" \n                       showFirstLastButtons\n                       class=\"table-paginator\">\n        </mat-paginator>\n      </div>\n    </mat-card-content>\n  </mat-card>\n</div>\n\n<!-- Loading Template -->\n<ng-template #loadingTemplate>\n  <div class=\"loading-container\">\n    <mat-spinner diameter=\"40\"></mat-spinner>\n    <p>Loading departments...</p>\n  </div>\n</ng-template>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/employees/employee-dialog/employee-dialog.component.html":
/*!***************************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/employees/employee-dialog/employee-dialog.component.html ***!
  \***************************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"employee-dialog\">\n  <h2 mat-dialog-title>\n    <mat-icon>{{ isEdit ? 'edit' : 'person_add' }}</mat-icon>\n    {{ isEdit ? 'Edit Employee' : 'Create New Employee' }}\n  </h2>\n\n  <mat-dialog-content>\n    <form [formGroup]=\"employeeForm\" class=\"employee-form\">\n      \n      <!-- Personal Information -->\n      <div class=\"form-section\">\n        <h3>Personal Information</h3>\n        \n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>First Name</mat-label>\n            <input matInput formControlName=\"firstName\" required>\n            <mat-error>{{ getErrorMessage('firstName') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Last Name</mat-label>\n            <input matInput formControlName=\"lastName\" required>\n            <mat-error>{{ getErrorMessage('lastName') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Email</mat-label>\n            <input matInput formControlName=\"email\" type=\"email\" required>\n            <mat-error>{{ getErrorMessage('email') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Phone</mat-label>\n            <input matInput formControlName=\"phone\" required>\n            <mat-error>{{ getErrorMessage('phone') }}</mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n\n      <!-- Work Information -->\n      <div class=\"form-section\">\n        <h3>Work Information</h3>\n        \n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Position</mat-label>\n            <input matInput formControlName=\"position\" required>\n            <mat-error>{{ getErrorMessage('position') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Status</mat-label>\n            <mat-select formControlName=\"status\" required>\n              <mat-option value=\"active\">Active</mat-option>\n              <mat-option value=\"inactive\">Inactive</mat-option>\n              <mat-option value=\"terminated\">Terminated</mat-option>\n            </mat-select>\n            <mat-error>{{ getErrorMessage('status') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Company</mat-label>\n            <mat-select formControlName=\"companyId\" \n                       (selectionChange)=\"onCompanyChange($event.value)\" \n                       required>\n              <mat-option *ngFor=\"let company of companies\" [value]=\"company.id\">\n                {{ company.name }}\n              </mat-option>\n            </mat-select>\n            <mat-error>{{ getErrorMessage('companyId') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Department</mat-label>\n            <mat-select formControlName=\"departmentId\" required>\n              <mat-option *ngFor=\"let department of filteredDepartments\" [value]=\"department.id\">\n                {{ department.name }}\n              </mat-option>\n            </mat-select>\n            <mat-error>{{ getErrorMessage('departmentId') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Hire Date</mat-label>\n            <input matInput [matDatepicker]=\"picker\" formControlName=\"hireDate\" required>\n            <mat-datepicker-toggle matSuffix [for]=\"picker\"></mat-datepicker-toggle>\n            <mat-datepicker #picker></mat-datepicker>\n            <mat-error>{{ getErrorMessage('hireDate') }}</mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n\n      <!-- Address -->\n      <div class=\"form-section\" formGroupName=\"address\">\n        <h3>Address</h3>\n        \n        <div class=\"form-row\">\n          <mat-form-field appearance=\"outline\" class=\"full-width\">\n            <mat-label>Street Address</mat-label>\n            <input matInput formControlName=\"street\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'street') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>City</mat-label>\n            <input matInput formControlName=\"city\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'city') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>State</mat-label>\n            <input matInput formControlName=\"state\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'state') }}</mat-error>\n          </mat-form-field>\n        </div>\n\n        <div class=\"form-row two-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>ZIP Code</mat-label>\n            <input matInput formControlName=\"zipCode\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'zipCode') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Country</mat-label>\n            <input matInput formControlName=\"country\" required>\n            <mat-error>{{ getNestedErrorMessage('address', 'country') }}</mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n\n      <!-- Emergency Contact -->\n      <div class=\"form-section\" formGroupName=\"emergencyContact\">\n        <h3>Emergency Contact</h3>\n        \n        <div class=\"form-row three-columns\">\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Name</mat-label>\n            <input matInput formControlName=\"name\" required>\n            <mat-error>{{ getNestedErrorMessage('emergencyContact', 'name') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Relationship</mat-label>\n            <input matInput formControlName=\"relationship\" required>\n            <mat-error>{{ getNestedErrorMessage('emergencyContact', 'relationship') }}</mat-error>\n          </mat-form-field>\n\n          <mat-form-field appearance=\"outline\">\n            <mat-label>Phone</mat-label>\n            <input matInput formControlName=\"phone\" required>\n            <mat-error>{{ getNestedErrorMessage('emergencyContact', 'phone') }}</mat-error>\n          </mat-form-field>\n        </div>\n      </div>\n    </form>\n  </mat-dialog-content>\n\n  <mat-dialog-actions align=\"end\">\n    <button mat-button (click)=\"onCancel()\" type=\"button\">\n      Cancel\n    </button>\n    <button mat-raised-button \n            color=\"primary\" \n            (click)=\"onSubmit()\"\n            [disabled]=\"employeeForm.invalid\">\n      <mat-icon>{{ isEdit ? 'save' : 'add' }}</mat-icon>\n      {{ isEdit ? 'Update' : 'Create' }} Employee\n    </button>\n  </mat-dialog-actions>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/employees/employees.component.html":
/*!*****************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/employees/employees.component.html ***!
  \*****************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"employees-container\">\n  <!-- Header -->\n  <div class=\"page-header\">\n    <div class=\"header-content\">\n      <div class=\"header-info\">\n        <h1>\n          <mat-icon class=\"header-icon\">people</mat-icon>\n          Employees\n        </h1>\n        <p>Manage your workforce and employee information</p>\n      </div>\n      <button mat-raised-button color=\"primary\" (click)=\"openCreateDialog()\" class=\"add-button\">\n        <mat-icon>add</mat-icon>\n        Add Employee\n      </button>\n    </div>\n  </div>\n\n  <!-- Search and Filters -->\n  <mat-card class=\"search-card\">\n    <mat-card-content>\n      <div class=\"search-container\">\n        <mat-form-field appearance=\"outline\" class=\"search-field\">\n          <mat-label>Search employees</mat-label>\n          <input matInput \n                 [(ngModel)]=\"searchTerm\" \n                 (keyup)=\"applyFilter()\"\n                 placeholder=\"Search by name, position, email...\">\n          <mat-icon matSuffix>search</mat-icon>\n        </mat-form-field>\n        \n        <mat-form-field appearance=\"outline\" class=\"filter-field\">\n          <mat-label>Status Filter</mat-label>\n          <mat-select [(value)]=\"statusFilter\" (selectionChange)=\"onStatusFilterChange()\">\n            <mat-option value=\"all\">All Status</mat-option>\n            <mat-option value=\"active\">Active</mat-option>\n            <mat-option value=\"inactive\">Inactive</mat-option>\n            <mat-option value=\"terminated\">Terminated</mat-option>\n          </mat-select>\n        </mat-form-field>\n        \n        <div class=\"search-info\">\n          <mat-chip-list>\n            <mat-chip color=\"primary\" selected>\n              {{ dataSource.filteredData.length }} employees\n            </mat-chip>\n          </mat-chip-list>\n        </div>\n      </div>\n    </mat-card-content>\n  </mat-card>\n\n  <!-- Employees Table -->\n  <mat-card class=\"table-card\">\n    <mat-card-header>\n      <mat-card-title>\n        <mat-icon>people</mat-icon>\n        Employees List\n      </mat-card-title>\n    </mat-card-header>\n    \n    <mat-card-content>\n      <div class=\"table-container\" *ngIf=\"!loading; else loadingTemplate\">\n        <mat-table [dataSource]=\"dataSource\" matSort class=\"employees-table\">\n          \n          <!-- Name Column -->\n          <ng-container matColumnDef=\"name\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Employee</mat-header-cell>\n            <mat-cell *matCellDef=\"let employee\">\n              <div class=\"employee-cell\">\n                <div class=\"employee-name\">{{ employee.firstName }} {{ employee.lastName }}</div>\n                <div class=\"employee-contact\">\n                  <mat-icon class=\"small-icon\">email</mat-icon>\n                  {{ employee.email }}\n                </div>\n                <div class=\"employee-contact\">\n                  <mat-icon class=\"small-icon\">phone</mat-icon>\n                  {{ employee.phone }}\n                </div>\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Position Column -->\n          <ng-container matColumnDef=\"position\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Position</mat-header-cell>\n            <mat-cell *matCellDef=\"let employee\">\n              <mat-chip-list>\n                <mat-chip color=\"accent\" selected>{{ employee.position }}</mat-chip>\n              </mat-chip-list>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Department Column -->\n          <ng-container matColumnDef=\"department\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Department</mat-header-cell>\n            <mat-cell *matCellDef=\"let employee\">\n              <div class=\"department-cell\">\n                <mat-icon class=\"small-icon\">corporate_fare</mat-icon>\n                {{ getDepartmentName(employee.departmentId) }}\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Company Column -->\n          <ng-container matColumnDef=\"company\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Company</mat-header-cell>\n            <mat-cell *matCellDef=\"let employee\">\n              <div class=\"company-cell\">\n                <mat-icon class=\"small-icon\">business</mat-icon>\n                {{ getCompanyName(employee.companyId) }}\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Hire Date Column -->\n          <ng-container matColumnDef=\"hireDate\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Hire Date</mat-header-cell>\n            <mat-cell *matCellDef=\"let employee\">\n              <div class=\"date-cell\">\n                <mat-icon class=\"small-icon\">event</mat-icon>\n                {{ employee.hireDate | date:'mediumDate' }}\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Status Column -->\n          <ng-container matColumnDef=\"status\">\n            <mat-header-cell *matHeaderCellDef mat-sort-header>Status</mat-header-cell>\n            <mat-cell *matCellDef=\"let employee\">\n              <mat-chip [ngClass]=\"getStatusClass(employee.status)\" \n                        [appStatusColor]=\"employee.status\">\n                {{ employee.status | titlecase }}\n              </mat-chip>\n            </mat-cell>\n          </ng-container>\n\n          <!-- Actions Column -->\n          <ng-container matColumnDef=\"actions\">\n            <mat-header-cell *matHeaderCellDef>Actions</mat-header-cell>\n            <mat-cell *matCellDef=\"let employee\">\n              <div class=\"actions-cell\">\n                <button mat-icon-button \n                        color=\"primary\" \n                        (click)=\"openEditDialog(employee)\"\n                        matTooltip=\"Edit Employee\">\n                  <mat-icon>edit</mat-icon>\n                </button>\n                <button mat-icon-button \n                        color=\"warn\" \n                        (click)=\"deleteEmployee(employee)\"\n                        matTooltip=\"Delete Employee\">\n                  <mat-icon>delete</mat-icon>\n                </button>\n              </div>\n            </mat-cell>\n          </ng-container>\n\n          <mat-header-row *matHeaderRowDef=\"displayedColumns\"></mat-header-row>\n          <mat-row *matRowDef=\"let row; columns: displayedColumns;\" \n                   [ngClass]=\"'table-row'\"\n                   appHighlight></mat-row>\n        </mat-table>\n\n        <!-- Paginator -->\n        <mat-paginator [pageSizeOptions]=\"[5, 10, 20]\" \n                       showFirstLastButtons\n                       class=\"table-paginator\">\n        </mat-paginator>\n      </div>\n    </mat-card-content>\n  </mat-card>\n</div>\n\n<!-- Loading Template -->\n<ng-template #loadingTemplate>\n  <div class=\"loading-container\">\n    <mat-spinner diameter=\"40\"></mat-spinner>\n    <p>Loading employees...</p>\n  </div>\n</ng-template>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/salaries/salaries.component.html":
/*!***************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/salaries/salaries.component.html ***!
  \***************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"salaries-container\">\n  <!-- Header -->\n  <div class=\"page-header\">\n    <div class=\"header-content\">\n      <div class=\"header-info\">\n        <h1>\n          <mat-icon class=\"header-icon\">attach_money</mat-icon>\n          Salaries\n        </h1>\n        <p>Manage employee compensation and benefits</p>\n      </div>\n      <button mat-raised-button color=\"primary\" class=\"add-button\">\n        <mat-icon>add</mat-icon>\n        Add Salary Record\n      </button>\n    </div>\n  </div>\n\n  <!-- Placeholder Content -->\n  <mat-card class=\"placeholder-card\">\n    <mat-card-header>\n      <mat-card-title class=\"flex items-center\">\n        <mat-icon>attach_money</mat-icon>\n        Salaries Management\n      </mat-card-title>\n    </mat-card-header>\n    <mat-card-content class=\"placeholder-content\">\n      <div class=\"placeholder-icon\">\n        <mat-icon>attach_money</mat-icon>\n      </div>\n      <h3>Salaries Page</h3>\n      <p>\n        This page will contain full CRUD operations for managing employee salaries, benefits, \n        and compensation packages. Features will include salary history, benefit management, \n        payroll scheduling, and compensation analytics.\n      </p>\n      <button mat-raised-button color=\"accent\">\n        Continue Development\n      </button>\n    </mat-card-content>\n  </mat-card>\n</div>\n");

/***/ }),

/***/ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/salaries/salary-dialog/salary-dialog.component.html":
/*!**********************************************************************************************************************!*\
  !*** ./node_modules/raw-loader/dist/cjs.js!./src/app/components/salaries/salary-dialog/salary-dialog.component.html ***!
  \**********************************************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = ("<div class=\"salary-dialog\">\n  <h2 mat-dialog-title>Salary Dialog</h2>\n  <mat-dialog-content>\n    <p>Salary dialog form will be implemented here</p>\n  </mat-dialog-content>\n  <mat-dialog-actions>\n    <button mat-button>Cancel</button>\n    <button mat-raised-button color=\"primary\">Save</button>\n  </mat-dialog-actions>\n</div>\n");

/***/ }),

/***/ "./node_modules/tslib/tslib.es6.js":
/*!*****************************************!*\
  !*** ./node_modules/tslib/tslib.es6.js ***!
  \*****************************************/
/*! exports provided: __extends, __assign, __rest, __decorate, __param, __metadata, __awaiter, __generator, __createBinding, __exportStar, __values, __read, __spread, __spreadArrays, __await, __asyncGenerator, __asyncDelegator, __asyncValues, __makeTemplateObject, __importStar, __importDefault, __classPrivateFieldGet, __classPrivateFieldSet */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__extends", function() { return __extends; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__assign", function() { return __assign; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__rest", function() { return __rest; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__decorate", function() { return __decorate; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__param", function() { return __param; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__metadata", function() { return __metadata; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__awaiter", function() { return __awaiter; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__generator", function() { return __generator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__createBinding", function() { return __createBinding; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__exportStar", function() { return __exportStar; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__values", function() { return __values; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__read", function() { return __read; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__spread", function() { return __spread; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__spreadArrays", function() { return __spreadArrays; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__await", function() { return __await; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__asyncGenerator", function() { return __asyncGenerator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__asyncDelegator", function() { return __asyncDelegator; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__asyncValues", function() { return __asyncValues; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__makeTemplateObject", function() { return __makeTemplateObject; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__importStar", function() { return __importStar; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__importDefault", function() { return __importDefault; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__classPrivateFieldGet", function() { return __classPrivateFieldGet; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "__classPrivateFieldSet", function() { return __classPrivateFieldSet; });
/*! *****************************************************************************
Copyright (c) Microsoft Corporation.

Permission to use, copy, modify, and/or distribute this software for any
purpose with or without fee is hereby granted.

THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES WITH
REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF MERCHANTABILITY
AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR ANY SPECIAL, DIRECT,
INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER RESULTING FROM
LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR
OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR
PERFORMANCE OF THIS SOFTWARE.
***************************************************************************** */
/* global Reflect, Promise */

var extendStatics = function(d, b) {
    extendStatics = Object.setPrototypeOf ||
        ({ __proto__: [] } instanceof Array && function (d, b) { d.__proto__ = b; }) ||
        function (d, b) { for (var p in b) if (b.hasOwnProperty(p)) d[p] = b[p]; };
    return extendStatics(d, b);
};

function __extends(d, b) {
    extendStatics(d, b);
    function __() { this.constructor = d; }
    d.prototype = b === null ? Object.create(b) : (__.prototype = b.prototype, new __());
}

var __assign = function() {
    __assign = Object.assign || function __assign(t) {
        for (var s, i = 1, n = arguments.length; i < n; i++) {
            s = arguments[i];
            for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p)) t[p] = s[p];
        }
        return t;
    }
    return __assign.apply(this, arguments);
}

function __rest(s, e) {
    var t = {};
    for (var p in s) if (Object.prototype.hasOwnProperty.call(s, p) && e.indexOf(p) < 0)
        t[p] = s[p];
    if (s != null && typeof Object.getOwnPropertySymbols === "function")
        for (var i = 0, p = Object.getOwnPropertySymbols(s); i < p.length; i++) {
            if (e.indexOf(p[i]) < 0 && Object.prototype.propertyIsEnumerable.call(s, p[i]))
                t[p[i]] = s[p[i]];
        }
    return t;
}

function __decorate(decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
}

function __param(paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
}

function __metadata(metadataKey, metadataValue) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(metadataKey, metadataValue);
}

function __awaiter(thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
}

function __generator(thisArg, body) {
    var _ = { label: 0, sent: function() { if (t[0] & 1) throw t[1]; return t[1]; }, trys: [], ops: [] }, f, y, t, g;
    return g = { next: verb(0), "throw": verb(1), "return": verb(2) }, typeof Symbol === "function" && (g[Symbol.iterator] = function() { return this; }), g;
    function verb(n) { return function (v) { return step([n, v]); }; }
    function step(op) {
        if (f) throw new TypeError("Generator is already executing.");
        while (_) try {
            if (f = 1, y && (t = op[0] & 2 ? y["return"] : op[0] ? y["throw"] || ((t = y["return"]) && t.call(y), 0) : y.next) && !(t = t.call(y, op[1])).done) return t;
            if (y = 0, t) op = [op[0] & 2, t.value];
            switch (op[0]) {
                case 0: case 1: t = op; break;
                case 4: _.label++; return { value: op[1], done: false };
                case 5: _.label++; y = op[1]; op = [0]; continue;
                case 7: op = _.ops.pop(); _.trys.pop(); continue;
                default:
                    if (!(t = _.trys, t = t.length > 0 && t[t.length - 1]) && (op[0] === 6 || op[0] === 2)) { _ = 0; continue; }
                    if (op[0] === 3 && (!t || (op[1] > t[0] && op[1] < t[3]))) { _.label = op[1]; break; }
                    if (op[0] === 6 && _.label < t[1]) { _.label = t[1]; t = op; break; }
                    if (t && _.label < t[2]) { _.label = t[2]; _.ops.push(op); break; }
                    if (t[2]) _.ops.pop();
                    _.trys.pop(); continue;
            }
            op = body.call(thisArg, _);
        } catch (e) { op = [6, e]; y = 0; } finally { f = t = 0; }
        if (op[0] & 5) throw op[1]; return { value: op[0] ? op[1] : void 0, done: true };
    }
}

function __createBinding(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}

function __exportStar(m, exports) {
    for (var p in m) if (p !== "default" && !exports.hasOwnProperty(p)) exports[p] = m[p];
}

function __values(o) {
    var s = typeof Symbol === "function" && Symbol.iterator, m = s && o[s], i = 0;
    if (m) return m.call(o);
    if (o && typeof o.length === "number") return {
        next: function () {
            if (o && i >= o.length) o = void 0;
            return { value: o && o[i++], done: !o };
        }
    };
    throw new TypeError(s ? "Object is not iterable." : "Symbol.iterator is not defined.");
}

function __read(o, n) {
    var m = typeof Symbol === "function" && o[Symbol.iterator];
    if (!m) return o;
    var i = m.call(o), r, ar = [], e;
    try {
        while ((n === void 0 || n-- > 0) && !(r = i.next()).done) ar.push(r.value);
    }
    catch (error) { e = { error: error }; }
    finally {
        try {
            if (r && !r.done && (m = i["return"])) m.call(i);
        }
        finally { if (e) throw e.error; }
    }
    return ar;
}

function __spread() {
    for (var ar = [], i = 0; i < arguments.length; i++)
        ar = ar.concat(__read(arguments[i]));
    return ar;
}

function __spreadArrays() {
    for (var s = 0, i = 0, il = arguments.length; i < il; i++) s += arguments[i].length;
    for (var r = Array(s), k = 0, i = 0; i < il; i++)
        for (var a = arguments[i], j = 0, jl = a.length; j < jl; j++, k++)
            r[k] = a[j];
    return r;
};

function __await(v) {
    return this instanceof __await ? (this.v = v, this) : new __await(v);
}

function __asyncGenerator(thisArg, _arguments, generator) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var g = generator.apply(thisArg, _arguments || []), i, q = [];
    return i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i;
    function verb(n) { if (g[n]) i[n] = function (v) { return new Promise(function (a, b) { q.push([n, v, a, b]) > 1 || resume(n, v); }); }; }
    function resume(n, v) { try { step(g[n](v)); } catch (e) { settle(q[0][3], e); } }
    function step(r) { r.value instanceof __await ? Promise.resolve(r.value.v).then(fulfill, reject) : settle(q[0][2], r); }
    function fulfill(value) { resume("next", value); }
    function reject(value) { resume("throw", value); }
    function settle(f, v) { if (f(v), q.shift(), q.length) resume(q[0][0], q[0][1]); }
}

function __asyncDelegator(o) {
    var i, p;
    return i = {}, verb("next"), verb("throw", function (e) { throw e; }), verb("return"), i[Symbol.iterator] = function () { return this; }, i;
    function verb(n, f) { i[n] = o[n] ? function (v) { return (p = !p) ? { value: __await(o[n](v)), done: n === "return" } : f ? f(v) : v; } : f; }
}

function __asyncValues(o) {
    if (!Symbol.asyncIterator) throw new TypeError("Symbol.asyncIterator is not defined.");
    var m = o[Symbol.asyncIterator], i;
    return m ? m.call(o) : (o = typeof __values === "function" ? __values(o) : o[Symbol.iterator](), i = {}, verb("next"), verb("throw"), verb("return"), i[Symbol.asyncIterator] = function () { return this; }, i);
    function verb(n) { i[n] = o[n] && function (v) { return new Promise(function (resolve, reject) { v = o[n](v), settle(resolve, reject, v.done, v.value); }); }; }
    function settle(resolve, reject, d, v) { Promise.resolve(v).then(function(v) { resolve({ value: v, done: d }); }, reject); }
}

function __makeTemplateObject(cooked, raw) {
    if (Object.defineProperty) { Object.defineProperty(cooked, "raw", { value: raw }); } else { cooked.raw = raw; }
    return cooked;
};

function __importStar(mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (Object.hasOwnProperty.call(mod, k)) result[k] = mod[k];
    result.default = mod;
    return result;
}

function __importDefault(mod) {
    return (mod && mod.__esModule) ? mod : { default: mod };
}

function __classPrivateFieldGet(receiver, privateMap) {
    if (!privateMap.has(receiver)) {
        throw new TypeError("attempted to get private field on non-instance");
    }
    return privateMap.get(receiver);
}

function __classPrivateFieldSet(receiver, privateMap, value) {
    if (!privateMap.has(receiver)) {
        throw new TypeError("attempted to set private field on non-instance");
    }
    privateMap.set(receiver, value);
    return value;
}


/***/ }),

/***/ "./src/app/app-routing.module.ts":
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/*! exports provided: AppRoutingModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppRoutingModule", function() { return AppRoutingModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ "./node_modules/@angular/router/fesm5/router.js");
/* harmony import */ var _components_dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./components/dashboard/dashboard.component */ "./src/app/components/dashboard/dashboard.component.ts");
/* harmony import */ var _components_companies_companies_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./components/companies/companies.component */ "./src/app/components/companies/companies.component.ts");
/* harmony import */ var _components_departments_departments_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ./components/departments/departments.component */ "./src/app/components/departments/departments.component.ts");
/* harmony import */ var _components_employees_employees_component__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ./components/employees/employees.component */ "./src/app/components/employees/employees.component.ts");
/* harmony import */ var _components_candidates_candidates_component__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ./components/candidates/candidates.component */ "./src/app/components/candidates/candidates.component.ts");
/* harmony import */ var _components_salaries_salaries_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./components/salaries/salaries.component */ "./src/app/components/salaries/salaries.component.ts");
/* harmony import */ var _components_analytics_analytics_component__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ./components/analytics/analytics.component */ "./src/app/components/analytics/analytics.component.ts");










var routes = [
    { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
    { path: 'dashboard', component: _components_dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_3__["DashboardComponent"] },
    { path: 'companies', component: _components_companies_companies_component__WEBPACK_IMPORTED_MODULE_4__["CompaniesComponent"] },
    { path: 'departments', component: _components_departments_departments_component__WEBPACK_IMPORTED_MODULE_5__["DepartmentsComponent"] },
    { path: 'employees', component: _components_employees_employees_component__WEBPACK_IMPORTED_MODULE_6__["EmployeesComponent"] },
    { path: 'candidates', component: _components_candidates_candidates_component__WEBPACK_IMPORTED_MODULE_7__["CandidatesComponent"] },
    { path: 'salaries', component: _components_salaries_salaries_component__WEBPACK_IMPORTED_MODULE_8__["SalariesComponent"] },
    { path: 'analytics', component: _components_analytics_analytics_component__WEBPACK_IMPORTED_MODULE_9__["AnalyticsComponent"] },
    { path: '**', redirectTo: '/dashboard' }
];
var AppRoutingModule = /** @class */ (function () {
    function AppRoutingModule() {
    }
    AppRoutingModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            imports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"].forRoot(routes)],
            exports: [_angular_router__WEBPACK_IMPORTED_MODULE_2__["RouterModule"]]
        })
    ], AppRoutingModule);
    return AppRoutingModule;
}());



/***/ }),

/***/ "./src/app/app.component.css":
/*!***********************************!*\
  !*** ./src/app/app.component.css ***!
  \***********************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".sidenav-container {\n  height: 100vh;\n}\n\n.sidenav {\n  width: 280px;\n  background: #f8f9fa;\n  border-right: 1px solid #e0e0e0;\n}\n\n.sidenav-header {\n  padding: 20px;\n  text-align: center;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  color: white;\n  margin-bottom: 20px;\n}\n\n.sidenav-header .app-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  margin-bottom: 10px;\n}\n\n.sidenav-header h2 {\n  margin: 0;\n  font-weight: 300;\n  font-size: 24px;\n}\n\n.nav-item {\n  margin: 4px 12px;\n  border-radius: 8px;\n  transition: all 0.3s ease;\n}\n\n.nav-item:hover {\n  background-color: #e3f2fd;\n  color: #1976d2;\n}\n\n.active-link {\n  background-color: #e3f2fd !important;\n  color: #1976d2 !important;\n  font-weight: 500;\n}\n\n.active-link mat-icon {\n  color: #1976d2 !important;\n}\n\n.sidenav-footer {\n  position: absolute;\n  bottom: 20px;\n  width: 100%;\n  text-align: center;\n  color: #666;\n  font-size: 12px;\n  padding: 0 20px;\n}\n\n.main-content {\n  background-color: #f5f5f5;\n}\n\n.toolbar {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;\n  box-shadow: 0 2px 10px rgba(0,0,0,0.1);\n  z-index: 1000;\n}\n\n.menu-button {\n  margin-right: 16px;\n}\n\n.toolbar-spacer {\n  flex: 1 1 auto;\n}\n\n.app-title {\n  font-size: 20px;\n  font-weight: 300;\n}\n\n.page-content {\n  padding: 20px;\n  min-height: calc(100vh - 64px);\n  overflow-x: hidden;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .sidenav {\n    width: 100%;\n  }\n  \n  .page-content {\n    padding: 16px;\n  }\n  \n  .app-title {\n    font-size: 16px;\n  }\n}\n\n/* Custom scrollbar for sidenav */\n\n.sidenav::-webkit-scrollbar {\n  width: 6px;\n}\n\n.sidenav::-webkit-scrollbar-track {\n  background: #f1f1f1;\n}\n\n.sidenav::-webkit-scrollbar-thumb {\n  background: #c1c1c1;\n  border-radius: 3px;\n}\n\n.sidenav::-webkit-scrollbar-thumb:hover {\n  background: #a8a8a8;\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvYXBwLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLCtCQUErQjtBQUNqQzs7QUFFQTtFQUNFLGFBQWE7RUFDYixrQkFBa0I7RUFDbEIsNkRBQTZEO0VBQzdELFlBQVk7RUFDWixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxlQUFlO0VBQ2YsV0FBVztFQUNYLFlBQVk7RUFDWixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxTQUFTO0VBQ1QsZ0JBQWdCO0VBQ2hCLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxnQkFBZ0I7RUFDaEIsa0JBQWtCO0VBQ2xCLHlCQUF5QjtBQUMzQjs7QUFFQTtFQUNFLHlCQUF5QjtFQUN6QixjQUFjO0FBQ2hCOztBQUVBO0VBQ0Usb0NBQW9DO0VBQ3BDLHlCQUF5QjtFQUN6QixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsWUFBWTtFQUNaLFdBQVc7RUFDWCxrQkFBa0I7RUFDbEIsV0FBVztFQUNYLGVBQWU7RUFDZixlQUFlO0FBQ2pCOztBQUVBO0VBQ0UseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0Usd0VBQXdFO0VBQ3hFLHNDQUFzQztFQUN0QyxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsZUFBZTtFQUNmLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLGFBQWE7RUFDYiw4QkFBOEI7RUFDOUIsa0JBQWtCO0FBQ3BCOztBQUVBLHNCQUFzQjs7QUFDdEI7RUFDRTtJQUNFLFdBQVc7RUFDYjs7RUFFQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGVBQWU7RUFDakI7QUFDRjs7QUFFQSxpQ0FBaUM7O0FBQ2pDO0VBQ0UsVUFBVTtBQUNaOztBQUVBO0VBQ0UsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsbUJBQW1CO0VBQ25CLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLG1CQUFtQjtBQUNyQiIsImZpbGUiOiJzcmMvYXBwL2FwcC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNpZGVuYXYtY29udGFpbmVyIHtcbiAgaGVpZ2h0OiAxMDB2aDtcbn1cblxuLnNpZGVuYXYge1xuICB3aWR0aDogMjgwcHg7XG4gIGJhY2tncm91bmQ6ICNmOGY5ZmE7XG4gIGJvcmRlci1yaWdodDogMXB4IHNvbGlkICNlMGUwZTA7XG59XG5cbi5zaWRlbmF2LWhlYWRlciB7XG4gIHBhZGRpbmc6IDIwcHg7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzY2N2VlYSAwJSwgIzc2NGJhMiAxMDAlKTtcbiAgY29sb3I6IHdoaXRlO1xuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xufVxuXG4uc2lkZW5hdi1oZWFkZXIgLmFwcC1pY29uIHtcbiAgZm9udC1zaXplOiA0OHB4O1xuICB3aWR0aDogNDhweDtcbiAgaGVpZ2h0OiA0OHB4O1xuICBtYXJnaW4tYm90dG9tOiAxMHB4O1xufVxuXG4uc2lkZW5hdi1oZWFkZXIgaDIge1xuICBtYXJnaW46IDA7XG4gIGZvbnQtd2VpZ2h0OiAzMDA7XG4gIGZvbnQtc2l6ZTogMjRweDtcbn1cblxuLm5hdi1pdGVtIHtcbiAgbWFyZ2luOiA0cHggMTJweDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xufVxuXG4ubmF2LWl0ZW06aG92ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZTNmMmZkO1xuICBjb2xvcjogIzE5NzZkMjtcbn1cblxuLmFjdGl2ZS1saW5rIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2UzZjJmZCAhaW1wb3J0YW50O1xuICBjb2xvcjogIzE5NzZkMiAhaW1wb3J0YW50O1xuICBmb250LXdlaWdodDogNTAwO1xufVxuXG4uYWN0aXZlLWxpbmsgbWF0LWljb24ge1xuICBjb2xvcjogIzE5NzZkMiAhaW1wb3J0YW50O1xufVxuXG4uc2lkZW5hdi1mb290ZXIge1xuICBwb3NpdGlvbjogYWJzb2x1dGU7XG4gIGJvdHRvbTogMjBweDtcbiAgd2lkdGg6IDEwMCU7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgY29sb3I6ICM2NjY7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgcGFkZGluZzogMCAyMHB4O1xufVxuXG4ubWFpbi1jb250ZW50IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y1ZjVmNTtcbn1cblxuLnRvb2xiYXIge1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNjY3ZWVhIDAlLCAjNzY0YmEyIDEwMCUpICFpbXBvcnRhbnQ7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDEwcHggcmdiYSgwLDAsMCwwLjEpO1xuICB6LWluZGV4OiAxMDAwO1xufVxuXG4ubWVudS1idXR0b24ge1xuICBtYXJnaW4tcmlnaHQ6IDE2cHg7XG59XG5cbi50b29sYmFyLXNwYWNlciB7XG4gIGZsZXg6IDEgMSBhdXRvO1xufVxuXG4uYXBwLXRpdGxlIHtcbiAgZm9udC1zaXplOiAyMHB4O1xuICBmb250LXdlaWdodDogMzAwO1xufVxuXG4ucGFnZS1jb250ZW50IHtcbiAgcGFkZGluZzogMjBweDtcbiAgbWluLWhlaWdodDogY2FsYygxMDB2aCAtIDY0cHgpO1xuICBvdmVyZmxvdy14OiBoaWRkZW47XG59XG5cbi8qIFJlc3BvbnNpdmUgRGVzaWduICovXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcbiAgLnNpZGVuYXYge1xuICAgIHdpZHRoOiAxMDAlO1xuICB9XG4gIFxuICAucGFnZS1jb250ZW50IHtcbiAgICBwYWRkaW5nOiAxNnB4O1xuICB9XG4gIFxuICAuYXBwLXRpdGxlIHtcbiAgICBmb250LXNpemU6IDE2cHg7XG4gIH1cbn1cblxuLyogQ3VzdG9tIHNjcm9sbGJhciBmb3Igc2lkZW5hdiAqL1xuLnNpZGVuYXY6Oi13ZWJraXQtc2Nyb2xsYmFyIHtcbiAgd2lkdGg6IDZweDtcbn1cblxuLnNpZGVuYXY6Oi13ZWJraXQtc2Nyb2xsYmFyLXRyYWNrIHtcbiAgYmFja2dyb3VuZDogI2YxZjFmMTtcbn1cblxuLnNpZGVuYXY6Oi13ZWJraXQtc2Nyb2xsYmFyLXRodW1iIHtcbiAgYmFja2dyb3VuZDogI2MxYzFjMTtcbiAgYm9yZGVyLXJhZGl1czogM3B4O1xufVxuXG4uc2lkZW5hdjo6LXdlYmtpdC1zY3JvbGxiYXItdGh1bWI6aG92ZXIge1xuICBiYWNrZ3JvdW5kOiAjYThhOGE4O1xufVxuIl19 */");

/***/ }),

/***/ "./src/app/app.component.ts":
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/*! exports provided: AppComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppComponent", function() { return AppComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var AppComponent = /** @class */ (function () {
    function AppComponent() {
        this.title = 'HR Management System';
        this.sidenavOpened = true;
        this.navigationItems = [
            { name: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
            { name: 'Companies', route: '/companies', icon: 'business' },
            { name: 'Departments', route: '/departments', icon: 'corporate_fare' },
            { name: 'Employees', route: '/employees', icon: 'people' },
            { name: 'Candidates', route: '/candidates', icon: 'person_add' },
            { name: 'Salaries', route: '/salaries', icon: 'attach_money' },
            { name: 'Analytics', route: '/analytics', icon: 'analytics' }
        ];
    }
    AppComponent.prototype.toggleSidenav = function () {
        this.sidenavOpened = !this.sidenavOpened;
    };
    AppComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-root',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./app.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/app.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./app.component.css */ "./src/app/app.component.css")).default]
        })
    ], AppComponent);
    return AppComponent;
}());



/***/ }),

/***/ "./src/app/app.module.ts":
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/*! exports provided: AppModule */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AppModule", function() { return AppModule; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/platform-browser */ "./node_modules/@angular/platform-browser/fesm5/platform-browser.js");
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/platform-browser/animations */ "./node_modules/@angular/platform-browser/fesm5/animations.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ "./node_modules/@angular/common/fesm5/http.js");
/* harmony import */ var _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/toolbar */ "./node_modules/@angular/material/esm5/toolbar.es5.js");
/* harmony import */ var _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/material/sidenav */ "./node_modules/@angular/material/esm5/sidenav.es5.js");
/* harmony import */ var _angular_material_list__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/material/list */ "./node_modules/@angular/material/esm5/list.es5.js");
/* harmony import */ var _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/material/icon */ "./node_modules/@angular/material/esm5/icon.es5.js");
/* harmony import */ var _angular_material_button__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/material/button */ "./node_modules/@angular/material/esm5/button.es5.js");
/* harmony import */ var _angular_material_card__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/material/card */ "./node_modules/@angular/material/esm5/card.es5.js");
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/material/table */ "./node_modules/@angular/material/esm5/table.es5.js");
/* harmony import */ var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/material/paginator */ "./node_modules/@angular/material/esm5/paginator.es5.js");
/* harmony import */ var _angular_material_sort__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @angular/material/sort */ "./node_modules/@angular/material/esm5/sort.es5.js");
/* harmony import */ var _angular_material_input__WEBPACK_IMPORTED_MODULE_15__ = __webpack_require__(/*! @angular/material/input */ "./node_modules/@angular/material/esm5/input.es5.js");
/* harmony import */ var _angular_material_form_field__WEBPACK_IMPORTED_MODULE_16__ = __webpack_require__(/*! @angular/material/form-field */ "./node_modules/@angular/material/esm5/form-field.es5.js");
/* harmony import */ var _angular_material_select__WEBPACK_IMPORTED_MODULE_17__ = __webpack_require__(/*! @angular/material/select */ "./node_modules/@angular/material/esm5/select.es5.js");
/* harmony import */ var _angular_material_datepicker__WEBPACK_IMPORTED_MODULE_18__ = __webpack_require__(/*! @angular/material/datepicker */ "./node_modules/@angular/material/esm5/datepicker.es5.js");
/* harmony import */ var _angular_material_core__WEBPACK_IMPORTED_MODULE_19__ = __webpack_require__(/*! @angular/material/core */ "./node_modules/@angular/material/esm5/core.es5.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_20__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_21__ = __webpack_require__(/*! @angular/material/snack-bar */ "./node_modules/@angular/material/esm5/snack-bar.es5.js");
/* harmony import */ var _angular_material_chips__WEBPACK_IMPORTED_MODULE_22__ = __webpack_require__(/*! @angular/material/chips */ "./node_modules/@angular/material/esm5/chips.es5.js");
/* harmony import */ var _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_23__ = __webpack_require__(/*! @angular/material/checkbox */ "./node_modules/@angular/material/esm5/checkbox.es5.js");
/* harmony import */ var _angular_material_tabs__WEBPACK_IMPORTED_MODULE_24__ = __webpack_require__(/*! @angular/material/tabs */ "./node_modules/@angular/material/esm5/tabs.es5.js");
/* harmony import */ var _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_25__ = __webpack_require__(/*! @angular/material/progress-spinner */ "./node_modules/@angular/material/esm5/progress-spinner.es5.js");
/* harmony import */ var _angular_material_menu__WEBPACK_IMPORTED_MODULE_26__ = __webpack_require__(/*! @angular/material/menu */ "./node_modules/@angular/material/esm5/menu.es5.js");
/* harmony import */ var _angular_material_badge__WEBPACK_IMPORTED_MODULE_27__ = __webpack_require__(/*! @angular/material/badge */ "./node_modules/@angular/material/esm5/badge.es5.js");
/* harmony import */ var _angular_material_expansion__WEBPACK_IMPORTED_MODULE_28__ = __webpack_require__(/*! @angular/material/expansion */ "./node_modules/@angular/material/esm5/expansion.es5.js");
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_29__ = __webpack_require__(/*! ./app-routing.module */ "./src/app/app-routing.module.ts");
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_30__ = __webpack_require__(/*! ./app.component */ "./src/app/app.component.ts");
/* harmony import */ var _components_dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_31__ = __webpack_require__(/*! ./components/dashboard/dashboard.component */ "./src/app/components/dashboard/dashboard.component.ts");
/* harmony import */ var _components_companies_companies_component__WEBPACK_IMPORTED_MODULE_32__ = __webpack_require__(/*! ./components/companies/companies.component */ "./src/app/components/companies/companies.component.ts");
/* harmony import */ var _components_departments_departments_component__WEBPACK_IMPORTED_MODULE_33__ = __webpack_require__(/*! ./components/departments/departments.component */ "./src/app/components/departments/departments.component.ts");
/* harmony import */ var _components_employees_employees_component__WEBPACK_IMPORTED_MODULE_34__ = __webpack_require__(/*! ./components/employees/employees.component */ "./src/app/components/employees/employees.component.ts");
/* harmony import */ var _components_candidates_candidates_component__WEBPACK_IMPORTED_MODULE_35__ = __webpack_require__(/*! ./components/candidates/candidates.component */ "./src/app/components/candidates/candidates.component.ts");
/* harmony import */ var _components_salaries_salaries_component__WEBPACK_IMPORTED_MODULE_36__ = __webpack_require__(/*! ./components/salaries/salaries.component */ "./src/app/components/salaries/salaries.component.ts");
/* harmony import */ var _components_analytics_analytics_component__WEBPACK_IMPORTED_MODULE_37__ = __webpack_require__(/*! ./components/analytics/analytics.component */ "./src/app/components/analytics/analytics.component.ts");
/* harmony import */ var _components_companies_company_dialog_company_dialog_component__WEBPACK_IMPORTED_MODULE_38__ = __webpack_require__(/*! ./components/companies/company-dialog/company-dialog.component */ "./src/app/components/companies/company-dialog/company-dialog.component.ts");
/* harmony import */ var _components_employees_employee_dialog_employee_dialog_component__WEBPACK_IMPORTED_MODULE_39__ = __webpack_require__(/*! ./components/employees/employee-dialog/employee-dialog.component */ "./src/app/components/employees/employee-dialog/employee-dialog.component.ts");
/* harmony import */ var _components_departments_department_dialog_department_dialog_component__WEBPACK_IMPORTED_MODULE_40__ = __webpack_require__(/*! ./components/departments/department-dialog/department-dialog.component */ "./src/app/components/departments/department-dialog/department-dialog.component.ts");
/* harmony import */ var _components_candidates_candidate_dialog_candidate_dialog_component__WEBPACK_IMPORTED_MODULE_41__ = __webpack_require__(/*! ./components/candidates/candidate-dialog/candidate-dialog.component */ "./src/app/components/candidates/candidate-dialog/candidate-dialog.component.ts");
/* harmony import */ var _components_salaries_salary_dialog_salary_dialog_component__WEBPACK_IMPORTED_MODULE_42__ = __webpack_require__(/*! ./components/salaries/salary-dialog/salary-dialog.component */ "./src/app/components/salaries/salary-dialog/salary-dialog.component.ts");
/* harmony import */ var _directives_highlight_directive__WEBPACK_IMPORTED_MODULE_43__ = __webpack_require__(/*! ./directives/highlight.directive */ "./src/app/directives/highlight.directive.ts");
/* harmony import */ var _directives_status_color_directive__WEBPACK_IMPORTED_MODULE_44__ = __webpack_require__(/*! ./directives/status-color.directive */ "./src/app/directives/status-color.directive.ts");
/* harmony import */ var _services_hr_database_service__WEBPACK_IMPORTED_MODULE_45__ = __webpack_require__(/*! ./services/hr-database.service */ "./src/app/services/hr-database.service.ts");






// Angular Material Modules























// Components














// Directives


// Services

var AppModule = /** @class */ (function () {
    function AppModule() {
    }
    AppModule = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["NgModule"])({
            declarations: [
                _app_component__WEBPACK_IMPORTED_MODULE_30__["AppComponent"],
                _components_dashboard_dashboard_component__WEBPACK_IMPORTED_MODULE_31__["DashboardComponent"],
                _components_companies_companies_component__WEBPACK_IMPORTED_MODULE_32__["CompaniesComponent"],
                _components_departments_departments_component__WEBPACK_IMPORTED_MODULE_33__["DepartmentsComponent"],
                _components_employees_employees_component__WEBPACK_IMPORTED_MODULE_34__["EmployeesComponent"],
                _components_candidates_candidates_component__WEBPACK_IMPORTED_MODULE_35__["CandidatesComponent"],
                _components_salaries_salaries_component__WEBPACK_IMPORTED_MODULE_36__["SalariesComponent"],
                _components_analytics_analytics_component__WEBPACK_IMPORTED_MODULE_37__["AnalyticsComponent"],
                _components_companies_company_dialog_company_dialog_component__WEBPACK_IMPORTED_MODULE_38__["CompanyDialogComponent"],
                _components_employees_employee_dialog_employee_dialog_component__WEBPACK_IMPORTED_MODULE_39__["EmployeeDialogComponent"],
                _components_departments_department_dialog_department_dialog_component__WEBPACK_IMPORTED_MODULE_40__["DepartmentDialogComponent"],
                _components_candidates_candidate_dialog_candidate_dialog_component__WEBPACK_IMPORTED_MODULE_41__["CandidateDialogComponent"],
                _components_salaries_salary_dialog_salary_dialog_component__WEBPACK_IMPORTED_MODULE_42__["SalaryDialogComponent"],
                _directives_highlight_directive__WEBPACK_IMPORTED_MODULE_43__["HighlightDirective"],
                _directives_status_color_directive__WEBPACK_IMPORTED_MODULE_44__["StatusColorDirective"]
            ],
            imports: [
                _angular_platform_browser__WEBPACK_IMPORTED_MODULE_2__["BrowserModule"],
                _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_3__["BrowserAnimationsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ReactiveFormsModule"],
                _angular_forms__WEBPACK_IMPORTED_MODULE_4__["FormsModule"],
                _angular_common_http__WEBPACK_IMPORTED_MODULE_5__["HttpClientModule"],
                _app_routing_module__WEBPACK_IMPORTED_MODULE_29__["AppRoutingModule"],
                // Angular Material Modules
                _angular_material_toolbar__WEBPACK_IMPORTED_MODULE_6__["MatToolbarModule"],
                _angular_material_sidenav__WEBPACK_IMPORTED_MODULE_7__["MatSidenavModule"],
                _angular_material_list__WEBPACK_IMPORTED_MODULE_8__["MatListModule"],
                _angular_material_icon__WEBPACK_IMPORTED_MODULE_9__["MatIconModule"],
                _angular_material_button__WEBPACK_IMPORTED_MODULE_10__["MatButtonModule"],
                _angular_material_card__WEBPACK_IMPORTED_MODULE_11__["MatCardModule"],
                _angular_material_table__WEBPACK_IMPORTED_MODULE_12__["MatTableModule"],
                _angular_material_paginator__WEBPACK_IMPORTED_MODULE_13__["MatPaginatorModule"],
                _angular_material_sort__WEBPACK_IMPORTED_MODULE_14__["MatSortModule"],
                _angular_material_input__WEBPACK_IMPORTED_MODULE_15__["MatInputModule"],
                _angular_material_form_field__WEBPACK_IMPORTED_MODULE_16__["MatFormFieldModule"],
                _angular_material_select__WEBPACK_IMPORTED_MODULE_17__["MatSelectModule"],
                _angular_material_datepicker__WEBPACK_IMPORTED_MODULE_18__["MatDatepickerModule"],
                _angular_material_core__WEBPACK_IMPORTED_MODULE_19__["MatNativeDateModule"],
                _angular_material_dialog__WEBPACK_IMPORTED_MODULE_20__["MatDialogModule"],
                _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_21__["MatSnackBarModule"],
                _angular_material_chips__WEBPACK_IMPORTED_MODULE_22__["MatChipsModule"],
                _angular_material_checkbox__WEBPACK_IMPORTED_MODULE_23__["MatCheckboxModule"],
                _angular_material_tabs__WEBPACK_IMPORTED_MODULE_24__["MatTabsModule"],
                _angular_material_progress_spinner__WEBPACK_IMPORTED_MODULE_25__["MatProgressSpinnerModule"],
                _angular_material_menu__WEBPACK_IMPORTED_MODULE_26__["MatMenuModule"],
                _angular_material_badge__WEBPACK_IMPORTED_MODULE_27__["MatBadgeModule"],
                _angular_material_expansion__WEBPACK_IMPORTED_MODULE_28__["MatExpansionModule"]
            ],
            providers: [
                _services_hr_database_service__WEBPACK_IMPORTED_MODULE_45__["HrDatabaseService"]
            ],
            bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_30__["AppComponent"]]
        })
    ], AppModule);
    return AppModule;
}());



/***/ }),

/***/ "./src/app/components/analytics/analytics.component.css":
/*!**************************************************************!*\
  !*** ./src/app/components/analytics/analytics.component.css ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".analytics-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n}\n\n.page-header {\n  margin-bottom: 24px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.header-info h1 {\n  display: flex;\n  align-items: center;\n  margin: 0 0 8px 0;\n  font-size: 28px;\n  font-weight: 400;\n  color: #333;\n}\n\n.header-icon {\n  margin-right: 12px;\n  color: #1976d2;\n}\n\n.header-info p {\n  margin: 0;\n  color: #666;\n  font-size: 16px;\n}\n\n.add-button {\n  border-radius: 8px;\n  font-weight: 500;\n}\n\n.placeholder-card {\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.placeholder-content {\n  text-align: center;\n  padding: 60px 20px;\n}\n\n.placeholder-icon {\n  width: 96px;\n  height: 96px;\n  margin: 0 auto 24px;\n  background-color: #f5f5f5;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.placeholder-icon mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #999;\n}\n\n.placeholder-content h3 {\n  margin: 0 0 16px 0;\n  color: #333;\n  font-size: 24px;\n  font-weight: 400;\n}\n\n.placeholder-content p {\n  margin: 0 0 24px 0;\n  color: #666;\n  max-width: 500px;\n  margin-left: auto;\n  margin-right: auto;\n  line-height: 1.6;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .analytics-container {\n    padding: 16px;\n  }\n\n  .header-content {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .placeholder-content {\n    padding: 40px 16px;\n  }\n\n  .placeholder-content h3 {\n    font-size: 20px;\n  }\n\n  .placeholder-icon {\n    width: 80px;\n    height: 80px;\n  }\n\n  .placeholder-icon mat-icon {\n    font-size: 40px;\n    width: 40px;\n    height: 40px;\n  }\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9hbmFseXRpY3MvYW5hbHl0aWNzLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxpQkFBaUI7RUFDakIsY0FBYztFQUNkLGFBQWE7QUFDZjs7QUFFQTtFQUNFLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLGFBQWE7RUFDYiw4QkFBOEI7RUFDOUIsbUJBQW1CO0VBQ25CLGVBQWU7RUFDZixTQUFTO0FBQ1g7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLGlCQUFpQjtFQUNqQixlQUFlO0VBQ2YsZ0JBQWdCO0VBQ2hCLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsU0FBUztFQUNULFdBQVc7RUFDWCxlQUFlO0FBQ2pCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLG1CQUFtQjtFQUNuQixxQ0FBcUM7QUFDdkM7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0UsV0FBVztFQUNYLFlBQVk7RUFDWixtQkFBbUI7RUFDbkIseUJBQXlCO0VBQ3pCLGtCQUFrQjtFQUNsQixhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLHVCQUF1QjtBQUN6Qjs7QUFFQTtFQUNFLGVBQWU7RUFDZixXQUFXO0VBQ1gsWUFBWTtFQUNaLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixXQUFXO0VBQ1gsZUFBZTtFQUNmLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixXQUFXO0VBQ1gsZ0JBQWdCO0VBQ2hCLGlCQUFpQjtFQUNqQixrQkFBa0I7RUFDbEIsZ0JBQWdCO0FBQ2xCOztBQUVBLHNCQUFzQjs7QUFDdEI7RUFDRTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLHNCQUFzQjtJQUN0QixvQkFBb0I7RUFDdEI7O0VBRUE7SUFDRSxrQkFBa0I7RUFDcEI7O0VBRUE7SUFDRSxlQUFlO0VBQ2pCOztFQUVBO0lBQ0UsV0FBVztJQUNYLFlBQVk7RUFDZDs7RUFFQTtJQUNFLGVBQWU7SUFDZixXQUFXO0lBQ1gsWUFBWTtFQUNkO0FBQ0YiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2FuYWx5dGljcy9hbmFseXRpY3MuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5hbmFseXRpY3MtY29udGFpbmVyIHtcbiAgbWF4LXdpZHRoOiAxMjAwcHg7XG4gIG1hcmdpbjogMCBhdXRvO1xuICBwYWRkaW5nOiAyMHB4O1xufVxuXG4ucGFnZS1oZWFkZXIge1xuICBtYXJnaW4tYm90dG9tOiAyNHB4O1xufVxuXG4uaGVhZGVyLWNvbnRlbnQge1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGZsZXgtd3JhcDogd3JhcDtcbiAgZ2FwOiAxNnB4O1xufVxuXG4uaGVhZGVyLWluZm8gaDEge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBtYXJnaW46IDAgMCA4cHggMDtcbiAgZm9udC1zaXplOiAyOHB4O1xuICBmb250LXdlaWdodDogNDAwO1xuICBjb2xvcjogIzMzMztcbn1cblxuLmhlYWRlci1pY29uIHtcbiAgbWFyZ2luLXJpZ2h0OiAxMnB4O1xuICBjb2xvcjogIzE5NzZkMjtcbn1cblxuLmhlYWRlci1pbmZvIHAge1xuICBtYXJnaW46IDA7XG4gIGNvbG9yOiAjNjY2O1xuICBmb250LXNpemU6IDE2cHg7XG59XG5cbi5hZGQtYnV0dG9uIHtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICBmb250LXdlaWdodDogNTAwO1xufVxuXG4ucGxhY2Vob2xkZXItY2FyZCB7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsMCwwLDAuMSk7XG59XG5cbi5wbGFjZWhvbGRlci1jb250ZW50IHtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBwYWRkaW5nOiA2MHB4IDIwcHg7XG59XG5cbi5wbGFjZWhvbGRlci1pY29uIHtcbiAgd2lkdGg6IDk2cHg7XG4gIGhlaWdodDogOTZweDtcbiAgbWFyZ2luOiAwIGF1dG8gMjRweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y1ZjVmNTtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbn1cblxuLnBsYWNlaG9sZGVyLWljb24gbWF0LWljb24ge1xuICBmb250LXNpemU6IDQ4cHg7XG4gIHdpZHRoOiA0OHB4O1xuICBoZWlnaHQ6IDQ4cHg7XG4gIGNvbG9yOiAjOTk5O1xufVxuXG4ucGxhY2Vob2xkZXItY29udGVudCBoMyB7XG4gIG1hcmdpbjogMCAwIDE2cHggMDtcbiAgY29sb3I6ICMzMzM7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbn1cblxuLnBsYWNlaG9sZGVyLWNvbnRlbnQgcCB7XG4gIG1hcmdpbjogMCAwIDI0cHggMDtcbiAgY29sb3I6ICM2NjY7XG4gIG1heC13aWR0aDogNTAwcHg7XG4gIG1hcmdpbi1sZWZ0OiBhdXRvO1xuICBtYXJnaW4tcmlnaHQ6IGF1dG87XG4gIGxpbmUtaGVpZ2h0OiAxLjY7XG59XG5cbi8qIFJlc3BvbnNpdmUgRGVzaWduICovXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcbiAgLmFuYWx5dGljcy1jb250YWluZXIge1xuICAgIHBhZGRpbmc6IDE2cHg7XG4gIH1cblxuICAuaGVhZGVyLWNvbnRlbnQge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIH1cblxuICAucGxhY2Vob2xkZXItY29udGVudCB7XG4gICAgcGFkZGluZzogNDBweCAxNnB4O1xuICB9XG5cbiAgLnBsYWNlaG9sZGVyLWNvbnRlbnQgaDMge1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgfVxuXG4gIC5wbGFjZWhvbGRlci1pY29uIHtcbiAgICB3aWR0aDogODBweDtcbiAgICBoZWlnaHQ6IDgwcHg7XG4gIH1cblxuICAucGxhY2Vob2xkZXItaWNvbiBtYXQtaWNvbiB7XG4gICAgZm9udC1zaXplOiA0MHB4O1xuICAgIHdpZHRoOiA0MHB4O1xuICAgIGhlaWdodDogNDBweDtcbiAgfVxufVxuIl19 */");

/***/ }),

/***/ "./src/app/components/analytics/analytics.component.ts":
/*!*************************************************************!*\
  !*** ./src/app/components/analytics/analytics.component.ts ***!
  \*************************************************************/
/*! exports provided: AnalyticsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "AnalyticsComponent", function() { return AnalyticsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var AnalyticsComponent = /** @class */ (function () {
    function AnalyticsComponent() {
    }
    AnalyticsComponent.prototype.ngOnInit = function () {
    };
    AnalyticsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-analytics',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./analytics.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/analytics/analytics.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./analytics.component.css */ "./src/app/components/analytics/analytics.component.css")).default]
        })
    ], AnalyticsComponent);
    return AnalyticsComponent;
}());



/***/ }),

/***/ "./src/app/components/candidates/candidate-dialog/candidate-dialog.component.css":
/*!***************************************************************************************!*\
  !*** ./src/app/components/candidates/candidate-dialog/candidate-dialog.component.css ***!
  \***************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".dialog-container {\r\n  min-width: 400px;\r\n}\r\n\r\n.form-row {\r\n  display: flex;\r\n  gap: 16px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.form-field {\r\n  flex: 1;\r\n}\r\n\r\n.full-width {\r\n  width: 100%;\r\n}\r\n\r\n.dialog-actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  margin-top: 24px;\r\n}\r\n\r\n.error-message {\r\n  color: #f44336;\r\n  font-size: 12px;\r\n  margin-top: 4px;\r\n}\r\n\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9jYW5kaWRhdGVzL2NhbmRpZGF0ZS1kaWFsb2cvY2FuZGlkYXRlLWRpYWxvZy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLFNBQVM7RUFDVCxtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxPQUFPO0FBQ1Q7O0FBRUE7RUFDRSxXQUFXO0FBQ2I7O0FBRUE7RUFDRSxhQUFhO0VBQ2IseUJBQXlCO0VBQ3pCLFFBQVE7RUFDUixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxjQUFjO0VBQ2QsZUFBZTtFQUNmLGVBQWU7QUFDakIiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2NhbmRpZGF0ZXMvY2FuZGlkYXRlLWRpYWxvZy9jYW5kaWRhdGUtZGlhbG9nLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuZGlhbG9nLWNvbnRhaW5lciB7XHJcbiAgbWluLXdpZHRoOiA0MDBweDtcclxufVxyXG5cclxuLmZvcm0tcm93IHtcclxuICBkaXNwbGF5OiBmbGV4O1xyXG4gIGdhcDogMTZweDtcclxuICBtYXJnaW4tYm90dG9tOiAxNnB4O1xyXG59XHJcblxyXG4uZm9ybS1maWVsZCB7XHJcbiAgZmxleDogMTtcclxufVxyXG5cclxuLmZ1bGwtd2lkdGgge1xyXG4gIHdpZHRoOiAxMDAlO1xyXG59XHJcblxyXG4uZGlhbG9nLWFjdGlvbnMge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAganVzdGlmeS1jb250ZW50OiBmbGV4LWVuZDtcclxuICBnYXA6IDhweDtcclxuICBtYXJnaW4tdG9wOiAyNHB4O1xyXG59XHJcblxyXG4uZXJyb3ItbWVzc2FnZSB7XHJcbiAgY29sb3I6ICNmNDQzMzY7XHJcbiAgZm9udC1zaXplOiAxMnB4O1xyXG4gIG1hcmdpbi10b3A6IDRweDtcclxufVxyXG4iXX0= */");

/***/ }),

/***/ "./src/app/components/candidates/candidate-dialog/candidate-dialog.component.ts":
/*!**************************************************************************************!*\
  !*** ./src/app/components/candidates/candidate-dialog/candidate-dialog.component.ts ***!
  \**************************************************************************************/
/*! exports provided: CandidateDialogComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CandidateDialogComponent", function() { return CandidateDialogComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var CandidateDialogComponent = /** @class */ (function () {
    function CandidateDialogComponent() {
    }
    CandidateDialogComponent.prototype.ngOnInit = function () {
    };
    CandidateDialogComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-candidate-dialog',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./candidate-dialog.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/candidates/candidate-dialog/candidate-dialog.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./candidate-dialog.component.css */ "./src/app/components/candidates/candidate-dialog/candidate-dialog.component.css")).default]
        })
    ], CandidateDialogComponent);
    return CandidateDialogComponent;
}());



/***/ }),

/***/ "./src/app/components/candidates/candidates.component.css":
/*!****************************************************************!*\
  !*** ./src/app/components/candidates/candidates.component.css ***!
  \****************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".candidates-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n}\n\n.page-header {\n  margin-bottom: 24px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.header-info h1 {\n  display: flex;\n  align-items: center;\n  margin: 0 0 8px 0;\n  font-size: 28px;\n  font-weight: 400;\n  color: #333;\n}\n\n.header-icon {\n  margin-right: 12px;\n  color: #1976d2;\n}\n\n.header-info p {\n  margin: 0;\n  color: #666;\n  font-size: 16px;\n}\n\n.add-button {\n  border-radius: 8px;\n  font-weight: 500;\n}\n\n.placeholder-card {\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.placeholder-content {\n  text-align: center;\n  padding: 60px 20px;\n}\n\n.placeholder-icon {\n  width: 96px;\n  height: 96px;\n  margin: 0 auto 24px;\n  background-color: #f5f5f5;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.placeholder-icon mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #999;\n}\n\n.placeholder-content h3 {\n  margin: 0 0 16px 0;\n  color: #333;\n  font-size: 24px;\n  font-weight: 400;\n}\n\n.placeholder-content p {\n  margin: 0 0 24px 0;\n  color: #666;\n  max-width: 500px;\n  margin-left: auto;\n  margin-right: auto;\n  line-height: 1.6;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .candidates-container {\n    padding: 16px;\n  }\n\n  .header-content {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .placeholder-content {\n    padding: 40px 16px;\n  }\n\n  .placeholder-content h3 {\n    font-size: 20px;\n  }\n\n  .placeholder-icon {\n    width: 80px;\n    height: 80px;\n  }\n\n  .placeholder-icon mat-icon {\n    font-size: 40px;\n    width: 40px;\n    height: 40px;\n  }\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9jYW5kaWRhdGVzL2NhbmRpZGF0ZXMuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGlCQUFpQjtFQUNqQixjQUFjO0VBQ2QsYUFBYTtBQUNmOztBQUVBO0VBQ0UsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLDhCQUE4QjtFQUM5QixtQkFBbUI7RUFDbkIsZUFBZTtFQUNmLFNBQVM7QUFDWDs7QUFFQTtFQUNFLGFBQWE7RUFDYixtQkFBbUI7RUFDbkIsaUJBQWlCO0VBQ2pCLGVBQWU7RUFDZixnQkFBZ0I7RUFDaEIsV0FBVztBQUNiOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSxTQUFTO0VBQ1QsV0FBVztFQUNYLGVBQWU7QUFDakI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsbUJBQW1CO0VBQ25CLHFDQUFxQztBQUN2Qzs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxXQUFXO0VBQ1gsWUFBWTtFQUNaLG1CQUFtQjtFQUNuQix5QkFBeUI7RUFDekIsa0JBQWtCO0VBQ2xCLGFBQWE7RUFDYixtQkFBbUI7RUFDbkIsdUJBQXVCO0FBQ3pCOztBQUVBO0VBQ0UsZUFBZTtFQUNmLFdBQVc7RUFDWCxZQUFZO0VBQ1osV0FBVztBQUNiOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFdBQVc7RUFDWCxlQUFlO0VBQ2YsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFdBQVc7RUFDWCxnQkFBZ0I7RUFDaEIsaUJBQWlCO0VBQ2pCLGtCQUFrQjtFQUNsQixnQkFBZ0I7QUFDbEI7O0FBRUEsc0JBQXNCOztBQUN0QjtFQUNFO0lBQ0UsYUFBYTtFQUNmOztFQUVBO0lBQ0Usc0JBQXNCO0lBQ3RCLG9CQUFvQjtFQUN0Qjs7RUFFQTtJQUNFLGtCQUFrQjtFQUNwQjs7RUFFQTtJQUNFLGVBQWU7RUFDakI7O0VBRUE7SUFDRSxXQUFXO0lBQ1gsWUFBWTtFQUNkOztFQUVBO0lBQ0UsZUFBZTtJQUNmLFdBQVc7SUFDWCxZQUFZO0VBQ2Q7QUFDRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvY2FuZGlkYXRlcy9jYW5kaWRhdGVzLmNvbXBvbmVudC5jc3MiLCJzb3VyY2VzQ29udGVudCI6WyIuY2FuZGlkYXRlcy1jb250YWluZXIge1xuICBtYXgtd2lkdGg6IDEyMDBweDtcbiAgbWFyZ2luOiAwIGF1dG87XG4gIHBhZGRpbmc6IDIwcHg7XG59XG5cbi5wYWdlLWhlYWRlciB7XG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XG59XG5cbi5oZWFkZXItY29udGVudCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDE2cHg7XG59XG5cbi5oZWFkZXItaW5mbyBoMSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbjogMCAwIDhweCAwO1xuICBmb250LXNpemU6IDI4cHg7XG4gIGZvbnQtd2VpZ2h0OiA0MDA7XG4gIGNvbG9yOiAjMzMzO1xufVxuXG4uaGVhZGVyLWljb24ge1xuICBtYXJnaW4tcmlnaHQ6IDEycHg7XG4gIGNvbG9yOiAjMTk3NmQyO1xufVxuXG4uaGVhZGVyLWluZm8gcCB7XG4gIG1hcmdpbjogMDtcbiAgY29sb3I6ICM2NjY7XG4gIGZvbnQtc2l6ZTogMTZweDtcbn1cblxuLmFkZC1idXR0b24ge1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG59XG5cbi5wbGFjZWhvbGRlci1jYXJkIHtcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwwLDAsMC4xKTtcbn1cblxuLnBsYWNlaG9sZGVyLWNvbnRlbnQge1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIHBhZGRpbmc6IDYwcHggMjBweDtcbn1cblxuLnBsYWNlaG9sZGVyLWljb24ge1xuICB3aWR0aDogOTZweDtcbiAgaGVpZ2h0OiA5NnB4O1xuICBtYXJnaW46IDAgYXV0byAyNHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjVmNWY1O1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xufVxuXG4ucGxhY2Vob2xkZXItaWNvbiBtYXQtaWNvbiB7XG4gIGZvbnQtc2l6ZTogNDhweDtcbiAgd2lkdGg6IDQ4cHg7XG4gIGhlaWdodDogNDhweDtcbiAgY29sb3I6ICM5OTk7XG59XG5cbi5wbGFjZWhvbGRlci1jb250ZW50IGgzIHtcbiAgbWFyZ2luOiAwIDAgMTZweCAwO1xuICBjb2xvcjogIzMzMztcbiAgZm9udC1zaXplOiAyNHB4O1xuICBmb250LXdlaWdodDogNDAwO1xufVxuXG4ucGxhY2Vob2xkZXItY29udGVudCBwIHtcbiAgbWFyZ2luOiAwIDAgMjRweCAwO1xuICBjb2xvcjogIzY2NjtcbiAgbWF4LXdpZHRoOiA1MDBweDtcbiAgbWFyZ2luLWxlZnQ6IGF1dG87XG4gIG1hcmdpbi1yaWdodDogYXV0bztcbiAgbGluZS1oZWlnaHQ6IDEuNjtcbn1cblxuLyogUmVzcG9uc2l2ZSBEZXNpZ24gKi9cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuY2FuZGlkYXRlcy1jb250YWluZXIge1xuICAgIHBhZGRpbmc6IDE2cHg7XG4gIH1cblxuICAuaGVhZGVyLWNvbnRlbnQge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIH1cblxuICAucGxhY2Vob2xkZXItY29udGVudCB7XG4gICAgcGFkZGluZzogNDBweCAxNnB4O1xuICB9XG5cbiAgLnBsYWNlaG9sZGVyLWNvbnRlbnQgaDMge1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgfVxuXG4gIC5wbGFjZWhvbGRlci1pY29uIHtcbiAgICB3aWR0aDogODBweDtcbiAgICBoZWlnaHQ6IDgwcHg7XG4gIH1cblxuICAucGxhY2Vob2xkZXItaWNvbiBtYXQtaWNvbiB7XG4gICAgZm9udC1zaXplOiA0MHB4O1xuICAgIHdpZHRoOiA0MHB4O1xuICAgIGhlaWdodDogNDBweDtcbiAgfVxufVxuIl19 */");

/***/ }),

/***/ "./src/app/components/candidates/candidates.component.ts":
/*!***************************************************************!*\
  !*** ./src/app/components/candidates/candidates.component.ts ***!
  \***************************************************************/
/*! exports provided: CandidatesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CandidatesComponent", function() { return CandidatesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var CandidatesComponent = /** @class */ (function () {
    function CandidatesComponent() {
    }
    CandidatesComponent.prototype.ngOnInit = function () {
    };
    CandidatesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-candidates',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./candidates.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/candidates/candidates.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./candidates.component.css */ "./src/app/components/candidates/candidates.component.css")).default]
        })
    ], CandidatesComponent);
    return CandidatesComponent;
}());



/***/ }),

/***/ "./src/app/components/companies/companies.component.css":
/*!**************************************************************!*\
  !*** ./src/app/components/companies/companies.component.css ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".companies-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n}\n\n.page-header {\n  margin-bottom: 24px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.header-info h1 {\n  display: flex;\n  align-items: center;\n  margin: 0 0 8px 0;\n  font-size: 28px;\n  font-weight: 400;\n  color: #333;\n}\n\n.header-icon {\n  margin-right: 12px;\n  color: #1976d2;\n}\n\n.header-info p {\n  margin: 0;\n  color: #666;\n  font-size: 16px;\n}\n\n.add-button {\n  border-radius: 8px;\n  font-weight: 500;\n}\n\n.search-card {\n  margin-bottom: 24px;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.search-container {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n\n.search-field {\n  flex: 1;\n  min-width: 300px;\n}\n\n.search-info {\n  display: flex;\n  align-items: center;\n}\n\n.table-card {\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.table-container {\n  overflow-x: auto;\n}\n\n.companies-table {\n  width: 100%;\n  min-width: 800px;\n}\n\n.company-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.company-name {\n  font-weight: 500;\n  color: #333;\n}\n\n.company-contact {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n}\n\n.website-link {\n  color: #1976d2;\n  text-decoration: none;\n}\n\n.website-link:hover {\n  text-decoration: underline;\n}\n\n.location-cell,\n.employees-cell,\n.founded-cell {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #666;\n}\n\n.small-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.actions-cell {\n  display: flex;\n  gap: 8px;\n}\n\n.table-row:hover {\n  background-color: #f5f5f5;\n}\n\n.table-paginator {\n  border-top: 1px solid #e0e0e0;\n}\n\n.loading-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  color: #666;\n}\n\n.loading-container p {\n  margin-top: 16px;\n  font-size: 14px;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .companies-container {\n    padding: 16px;\n  }\n\n  .header-content {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .search-container {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .search-field {\n    min-width: auto;\n  }\n\n  .companies-table {\n    min-width: 600px;\n  }\n\n  .actions-cell {\n    flex-direction: column;\n  }\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9jb21wYW5pZXMvY29tcGFuaWVzLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxpQkFBaUI7RUFDakIsY0FBYztFQUNkLGFBQWE7QUFDZjs7QUFFQTtFQUNFLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLGFBQWE7RUFDYiw4QkFBOEI7RUFDOUIsbUJBQW1CO0VBQ25CLGVBQWU7RUFDZixTQUFTO0FBQ1g7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLGlCQUFpQjtFQUNqQixlQUFlO0VBQ2YsZ0JBQWdCO0VBQ2hCLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsU0FBUztFQUNULFdBQVc7RUFDWCxlQUFlO0FBQ2pCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLG1CQUFtQjtFQUNuQixtQkFBbUI7RUFDbkIscUNBQXFDO0FBQ3ZDOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixTQUFTO0VBQ1QsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLE9BQU87RUFDUCxnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsbUJBQW1CO0VBQ25CLHFDQUFxQztBQUN2Qzs7QUFFQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLFdBQVc7RUFDWCxnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isc0JBQXNCO0VBQ3RCLFFBQVE7QUFDVjs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLFFBQVE7RUFDUixlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsY0FBYztFQUNkLHFCQUFxQjtBQUN2Qjs7QUFFQTtFQUNFLDBCQUEwQjtBQUM1Qjs7QUFFQTs7O0VBR0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixRQUFRO0VBQ1IsV0FBVztBQUNiOztBQUVBO0VBQ0UsZUFBZTtFQUNmLFdBQVc7RUFDWCxZQUFZO0FBQ2Q7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsUUFBUTtBQUNWOztBQUVBO0VBQ0UseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UsNkJBQTZCO0FBQy9COztBQUVBO0VBQ0UsYUFBYTtFQUNiLHNCQUFzQjtFQUN0QixtQkFBbUI7RUFDbkIsdUJBQXVCO0VBQ3ZCLGtCQUFrQjtFQUNsQixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxnQkFBZ0I7RUFDaEIsZUFBZTtBQUNqQjs7QUFFQSxzQkFBc0I7O0FBQ3RCO0VBQ0U7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxzQkFBc0I7SUFDdEIsb0JBQW9CO0VBQ3RCOztFQUVBO0lBQ0Usc0JBQXNCO0lBQ3RCLG9CQUFvQjtFQUN0Qjs7RUFFQTtJQUNFLGVBQWU7RUFDakI7O0VBRUE7SUFDRSxnQkFBZ0I7RUFDbEI7O0VBRUE7SUFDRSxzQkFBc0I7RUFDeEI7QUFDRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvY29tcGFuaWVzL2NvbXBhbmllcy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmNvbXBhbmllcy1jb250YWluZXIge1xuICBtYXgtd2lkdGg6IDEyMDBweDtcbiAgbWFyZ2luOiAwIGF1dG87XG4gIHBhZGRpbmc6IDIwcHg7XG59XG5cbi5wYWdlLWhlYWRlciB7XG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XG59XG5cbi5oZWFkZXItY29udGVudCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDE2cHg7XG59XG5cbi5oZWFkZXItaW5mbyBoMSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbjogMCAwIDhweCAwO1xuICBmb250LXNpemU6IDI4cHg7XG4gIGZvbnQtd2VpZ2h0OiA0MDA7XG4gIGNvbG9yOiAjMzMzO1xufVxuXG4uaGVhZGVyLWljb24ge1xuICBtYXJnaW4tcmlnaHQ6IDEycHg7XG4gIGNvbG9yOiAjMTk3NmQyO1xufVxuXG4uaGVhZGVyLWluZm8gcCB7XG4gIG1hcmdpbjogMDtcbiAgY29sb3I6ICM2NjY7XG4gIGZvbnQtc2l6ZTogMTZweDtcbn1cblxuLmFkZC1idXR0b24ge1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG59XG5cbi5zZWFyY2gtY2FyZCB7XG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsMCwwLDAuMSk7XG59XG5cbi5zZWFyY2gtY29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAyMHB4O1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5cbi5zZWFyY2gtZmllbGQge1xuICBmbGV4OiAxO1xuICBtaW4td2lkdGg6IDMwMHB4O1xufVxuXG4uc2VhcmNoLWluZm8ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4udGFibGUtY2FyZCB7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsMCwwLDAuMSk7XG59XG5cbi50YWJsZS1jb250YWluZXIge1xuICBvdmVyZmxvdy14OiBhdXRvO1xufVxuXG4uY29tcGFuaWVzLXRhYmxlIHtcbiAgd2lkdGg6IDEwMCU7XG4gIG1pbi13aWR0aDogODAwcHg7XG59XG5cbi5jb21wYW55LWNlbGwge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDRweDtcbn1cblxuLmNvbXBhbnktbmFtZSB7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIGNvbG9yOiAjMzMzO1xufVxuXG4uY29tcGFueS1jb250YWN0IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA0cHg7XG4gIGZvbnQtc2l6ZTogMTJweDtcbn1cblxuLndlYnNpdGUtbGluayB7XG4gIGNvbG9yOiAjMTk3NmQyO1xuICB0ZXh0LWRlY29yYXRpb246IG5vbmU7XG59XG5cbi53ZWJzaXRlLWxpbms6aG92ZXIge1xuICB0ZXh0LWRlY29yYXRpb246IHVuZGVybGluZTtcbn1cblxuLmxvY2F0aW9uLWNlbGwsXG4uZW1wbG95ZWVzLWNlbGwsXG4uZm91bmRlZC1jZWxsIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA4cHg7XG4gIGNvbG9yOiAjNjY2O1xufVxuXG4uc21hbGwtaWNvbiB7XG4gIGZvbnQtc2l6ZTogMTZweDtcbiAgd2lkdGg6IDE2cHg7XG4gIGhlaWdodDogMTZweDtcbn1cblxuLmFjdGlvbnMtY2VsbCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogOHB4O1xufVxuXG4udGFibGUtcm93OmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y1ZjVmNTtcbn1cblxuLnRhYmxlLXBhZ2luYXRvciB7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCAjZTBlMGUwO1xufVxuXG4ubG9hZGluZy1jb250YWluZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgcGFkZGluZzogNjBweCAyMHB4O1xuICBjb2xvcjogIzY2Njtcbn1cblxuLmxvYWRpbmctY29udGFpbmVyIHAge1xuICBtYXJnaW4tdG9wOiAxNnB4O1xuICBmb250LXNpemU6IDE0cHg7XG59XG5cbi8qIFJlc3BvbnNpdmUgRGVzaWduICovXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcbiAgLmNvbXBhbmllcy1jb250YWluZXIge1xuICAgIHBhZGRpbmc6IDE2cHg7XG4gIH1cblxuICAuaGVhZGVyLWNvbnRlbnQge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIH1cblxuICAuc2VhcmNoLWNvbnRhaW5lciB7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogc3RyZXRjaDtcbiAgfVxuXG4gIC5zZWFyY2gtZmllbGQge1xuICAgIG1pbi13aWR0aDogYXV0bztcbiAgfVxuXG4gIC5jb21wYW5pZXMtdGFibGUge1xuICAgIG1pbi13aWR0aDogNjAwcHg7XG4gIH1cblxuICAuYWN0aW9ucy1jZWxsIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB9XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/components/companies/companies.component.ts":
/*!*************************************************************!*\
  !*** ./src/app/components/companies/companies.component.ts ***!
  \*************************************************************/
/*! exports provided: CompaniesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CompaniesComponent", function() { return CompaniesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/table */ "./node_modules/@angular/material/esm5/table.es5.js");
/* harmony import */ var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/paginator */ "./node_modules/@angular/material/esm5/paginator.es5.js");
/* harmony import */ var _angular_material_sort__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/sort */ "./node_modules/@angular/material/esm5/sort.es5.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/snack-bar */ "./node_modules/@angular/material/esm5/snack-bar.es5.js");
/* harmony import */ var _services_hr_database_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/hr-database.service */ "./src/app/services/hr-database.service.ts");
/* harmony import */ var _company_dialog_company_dialog_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./company-dialog/company-dialog.component */ "./src/app/components/companies/company-dialog/company-dialog.component.ts");









var CompaniesComponent = /** @class */ (function () {
    function CompaniesComponent(hrService, dialog, snackBar) {
        this.hrService = hrService;
        this.dialog = dialog;
        this.snackBar = snackBar;
        this.displayedColumns = ['name', 'industry', 'location', 'employees', 'founded', 'actions'];
        this.dataSource = new _angular_material_table__WEBPACK_IMPORTED_MODULE_2__["MatTableDataSource"]([]);
        this.loading = true;
        this.searchTerm = '';
    }
    CompaniesComponent.prototype.ngOnInit = function () {
        this.loadCompanies();
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.setupFilter();
    };
    CompaniesComponent.prototype.setupFilter = function () {
        this.dataSource.filterPredicate = function (data, filter) {
            var searchText = filter.toLowerCase();
            return data.name.toLowerCase().includes(searchText) ||
                data.industry.toLowerCase().includes(searchText) ||
                data.address.city.toLowerCase().includes(searchText) ||
                data.address.state.toLowerCase().includes(searchText);
        };
    };
    CompaniesComponent.prototype.applyFilter = function () {
        this.dataSource.filter = this.searchTerm.trim().toLowerCase();
        if (this.dataSource.paginator) {
            this.dataSource.paginator.firstPage();
        }
    };
    CompaniesComponent.prototype.loadCompanies = function () {
        var _this = this;
        this.loading = true;
        this.hrService.getCompanies().subscribe(function (response) {
            if (response.success) {
                _this.dataSource.data = response.data;
            }
            else {
                _this.showSnackBar('Failed to load companies', 'error');
            }
            _this.loading = false;
        }, function (error) {
            _this.showSnackBar('Error loading companies', 'error');
            _this.loading = false;
        });
    };
    CompaniesComponent.prototype.openCreateDialog = function () {
        var _this = this;
        var dialogRef = this.dialog.open(_company_dialog_company_dialog_component__WEBPACK_IMPORTED_MODULE_8__["CompanyDialogComponent"], {
            width: '600px',
            data: { company: null, isEdit: false }
        });
        dialogRef.afterClosed().subscribe(function (result) {
            if (result) {
                _this.createCompany(result);
            }
        });
    };
    CompaniesComponent.prototype.openEditDialog = function (company) {
        var _this = this;
        var dialogRef = this.dialog.open(_company_dialog_company_dialog_component__WEBPACK_IMPORTED_MODULE_8__["CompanyDialogComponent"], {
            width: '600px',
            data: { company: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, company), isEdit: true }
        });
        dialogRef.afterClosed().subscribe(function (result) {
            if (result) {
                _this.updateCompany(company.id, result);
            }
        });
    };
    CompaniesComponent.prototype.createCompany = function (companyData) {
        var _this = this;
        this.hrService.createCompany(companyData).subscribe(function (response) {
            if (response.success) {
                _this.showSnackBar('Company created successfully', 'success');
                _this.loadCompanies();
            }
            else {
                _this.showSnackBar('Failed to create company', 'error');
            }
        }, function (error) {
            _this.showSnackBar('Error creating company', 'error');
        });
    };
    CompaniesComponent.prototype.updateCompany = function (id, companyData) {
        var _this = this;
        this.hrService.updateCompany(id, companyData).subscribe(function (response) {
            if (response.success) {
                _this.showSnackBar('Company updated successfully', 'success');
                _this.loadCompanies();
            }
            else {
                _this.showSnackBar('Failed to update company', 'error');
            }
        }, function (error) {
            _this.showSnackBar('Error updating company', 'error');
        });
    };
    CompaniesComponent.prototype.deleteCompany = function (company) {
        var _this = this;
        if (confirm("Are you sure you want to delete " + company.name + "?")) {
            this.hrService.deleteCompany(company.id).subscribe(function (response) {
                if (response.success) {
                    _this.showSnackBar('Company deleted successfully', 'success');
                    _this.loadCompanies();
                }
                else {
                    _this.showSnackBar('Failed to delete company', 'error');
                }
            }, function (error) {
                _this.showSnackBar('Error deleting company', 'error');
            });
        }
    };
    CompaniesComponent.prototype.showSnackBar = function (message, type) {
        this.snackBar.open(message, 'Close', {
            duration: 3000,
            panelClass: type === 'success' ? 'success-snackbar' : 'error-snackbar'
        });
    };
    CompaniesComponent.ctorParameters = function () { return [
        { type: _services_hr_database_service__WEBPACK_IMPORTED_MODULE_7__["HrDatabaseService"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__["MatDialog"] },
        { type: _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_6__["MatSnackBar"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_3__["MatPaginator"], { static: true })
    ], CompaniesComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_4__["MatSort"], { static: true })
    ], CompaniesComponent.prototype, "sort", void 0);
    CompaniesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-companies',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./companies.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/companies/companies.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./companies.component.css */ "./src/app/components/companies/companies.component.css")).default]
        })
    ], CompaniesComponent);
    return CompaniesComponent;
}());



/***/ }),

/***/ "./src/app/components/companies/company-dialog/company-dialog.component.css":
/*!**********************************************************************************!*\
  !*** ./src/app/components/companies/company-dialog/company-dialog.component.css ***!
  \**********************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".company-dialog {\n  max-width: 600px;\n  width: 100%;\n}\n\n.company-form {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n\n.form-section {\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n  padding: 20px;\n  background-color: #fafafa;\n}\n\n.form-section h3 {\n  margin: 0 0 16px 0;\n  color: #333;\n  font-size: 18px;\n  font-weight: 500;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.form-section h3::before {\n  content: '';\n  width: 4px;\n  height: 20px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  border-radius: 2px;\n}\n\n.form-row {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.form-row:last-child {\n  margin-bottom: 0;\n}\n\n.form-row.two-columns {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n\n.full-width {\n  width: 100%;\n}\n\n.form-row mat-form-field {\n  flex: 1;\n}\n\n/* Material Form Field Customization */\n\nmat-form-field {\n  font-size: 14px;\n}\n\nmat-form-field mat-label {\n  color: #666;\n}\n\nmat-form-field.mat-focused mat-label {\n  color: #1976d2;\n}\n\nmat-form-field .mat-form-field-outline-thick {\n  color: #1976d2;\n}\n\nmat-form-field mat-error {\n  font-size: 12px;\n  color: #f44336;\n}\n\n/* Dialog Actions */\n\nmat-dialog-actions {\n  padding: 16px 24px;\n  border-top: 1px solid #e0e0e0;\n  margin: 0 -24px -24px -24px;\n  background-color: #fafafa;\n}\n\nmat-dialog-actions button {\n  margin-left: 8px;\n}\n\n/* Dialog Title */\n\nh2[mat-dialog-title] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 0 20px 0;\n  color: #333;\n  font-size: 24px;\n  font-weight: 400;\n}\n\nh2[mat-dialog-title] mat-icon {\n  color: #1976d2;\n}\n\n/* Dialog Content */\n\nmat-dialog-content {\n  max-height: 70vh;\n  overflow-y: auto;\n  padding: 0 24px;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .company-dialog {\n    max-width: 100%;\n    margin: 0;\n  }\n\n  .form-row.two-columns {\n    grid-template-columns: 1fr;\n  }\n\n  .form-section {\n    padding: 16px;\n  }\n\n  h2[mat-dialog-title] {\n    font-size: 20px;\n  }\n}\n\n/* Custom Scrollbar */\n\nmat-dialog-content::-webkit-scrollbar {\n  width: 6px;\n}\n\nmat-dialog-content::-webkit-scrollbar-track {\n  background: #f1f1f1;\n  border-radius: 3px;\n}\n\nmat-dialog-content::-webkit-scrollbar-thumb {\n  background: #c1c1c1;\n  border-radius: 3px;\n}\n\nmat-dialog-content::-webkit-scrollbar-thumb:hover {\n  background: #a8a8a8;\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9jb21wYW5pZXMvY29tcGFueS1kaWFsb2cvY29tcGFueS1kaWFsb2cuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGdCQUFnQjtFQUNoQixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isc0JBQXNCO0VBQ3RCLFNBQVM7QUFDWDs7QUFFQTtFQUNFLHlCQUF5QjtFQUN6QixrQkFBa0I7RUFDbEIsYUFBYTtFQUNiLHlCQUF5QjtBQUMzQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixXQUFXO0VBQ1gsZUFBZTtFQUNmLGdCQUFnQjtFQUNoQixhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLFFBQVE7QUFDVjs7QUFFQTtFQUNFLFdBQVc7RUFDWCxVQUFVO0VBQ1YsWUFBWTtFQUNaLDZEQUE2RDtFQUM3RCxrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsU0FBUztFQUNULG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLGFBQWE7RUFDYiw4QkFBOEI7RUFDOUIsU0FBUztBQUNYOztBQUVBO0VBQ0UsV0FBVztBQUNiOztBQUVBO0VBQ0UsT0FBTztBQUNUOztBQUVBLHNDQUFzQzs7QUFDdEM7RUFDRSxlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsV0FBVztBQUNiOztBQUVBO0VBQ0UsY0FBYztBQUNoQjs7QUFFQTtFQUNFLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSxlQUFlO0VBQ2YsY0FBYztBQUNoQjs7QUFFQSxtQkFBbUI7O0FBQ25CO0VBQ0Usa0JBQWtCO0VBQ2xCLDZCQUE2QjtFQUM3QiwyQkFBMkI7RUFDM0IseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0UsZ0JBQWdCO0FBQ2xCOztBQUVBLGlCQUFpQjs7QUFDakI7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLFNBQVM7RUFDVCxrQkFBa0I7RUFDbEIsV0FBVztFQUNYLGVBQWU7RUFDZixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxjQUFjO0FBQ2hCOztBQUVBLG1CQUFtQjs7QUFDbkI7RUFDRSxnQkFBZ0I7RUFDaEIsZ0JBQWdCO0VBQ2hCLGVBQWU7QUFDakI7O0FBRUEsc0JBQXNCOztBQUN0QjtFQUNFO0lBQ0UsZUFBZTtJQUNmLFNBQVM7RUFDWDs7RUFFQTtJQUNFLDBCQUEwQjtFQUM1Qjs7RUFFQTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLGVBQWU7RUFDakI7QUFDRjs7QUFFQSxxQkFBcUI7O0FBQ3JCO0VBQ0UsVUFBVTtBQUNaOztBQUVBO0VBQ0UsbUJBQW1CO0VBQ25CLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLG1CQUFtQjtFQUNuQixrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxtQkFBbUI7QUFDckIiLCJmaWxlIjoic3JjL2FwcC9jb21wb25lbnRzL2NvbXBhbmllcy9jb21wYW55LWRpYWxvZy9jb21wYW55LWRpYWxvZy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmNvbXBhbnktZGlhbG9nIHtcbiAgbWF4LXdpZHRoOiA2MDBweDtcbiAgd2lkdGg6IDEwMCU7XG59XG5cbi5jb21wYW55LWZvcm0ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDI0cHg7XG59XG5cbi5mb3JtLXNlY3Rpb24ge1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTBlMGUwO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIHBhZGRpbmc6IDIwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmYWZhZmE7XG59XG5cbi5mb3JtLXNlY3Rpb24gaDMge1xuICBtYXJnaW46IDAgMCAxNnB4IDA7XG4gIGNvbG9yOiAjMzMzO1xuICBmb250LXNpemU6IDE4cHg7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogOHB4O1xufVxuXG4uZm9ybS1zZWN0aW9uIGgzOjpiZWZvcmUge1xuICBjb250ZW50OiAnJztcbiAgd2lkdGg6IDRweDtcbiAgaGVpZ2h0OiAyMHB4O1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNjY3ZWVhIDAlLCAjNzY0YmEyIDEwMCUpO1xuICBib3JkZXItcmFkaXVzOiAycHg7XG59XG5cbi5mb3JtLXJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogMTZweDtcbiAgbWFyZ2luLWJvdHRvbTogMTZweDtcbn1cblxuLmZvcm0tcm93Omxhc3QtY2hpbGQge1xuICBtYXJnaW4tYm90dG9tOiAwO1xufVxuXG4uZm9ybS1yb3cudHdvLWNvbHVtbnMge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciAxZnI7XG4gIGdhcDogMTZweDtcbn1cblxuLmZ1bGwtd2lkdGgge1xuICB3aWR0aDogMTAwJTtcbn1cblxuLmZvcm0tcm93IG1hdC1mb3JtLWZpZWxkIHtcbiAgZmxleDogMTtcbn1cblxuLyogTWF0ZXJpYWwgRm9ybSBGaWVsZCBDdXN0b21pemF0aW9uICovXG5tYXQtZm9ybS1maWVsZCB7XG4gIGZvbnQtc2l6ZTogMTRweDtcbn1cblxubWF0LWZvcm0tZmllbGQgbWF0LWxhYmVsIHtcbiAgY29sb3I6ICM2NjY7XG59XG5cbm1hdC1mb3JtLWZpZWxkLm1hdC1mb2N1c2VkIG1hdC1sYWJlbCB7XG4gIGNvbG9yOiAjMTk3NmQyO1xufVxuXG5tYXQtZm9ybS1maWVsZCAubWF0LWZvcm0tZmllbGQtb3V0bGluZS10aGljayB7XG4gIGNvbG9yOiAjMTk3NmQyO1xufVxuXG5tYXQtZm9ybS1maWVsZCBtYXQtZXJyb3Ige1xuICBmb250LXNpemU6IDEycHg7XG4gIGNvbG9yOiAjZjQ0MzM2O1xufVxuXG4vKiBEaWFsb2cgQWN0aW9ucyAqL1xubWF0LWRpYWxvZy1hY3Rpb25zIHtcbiAgcGFkZGluZzogMTZweCAyNHB4O1xuICBib3JkZXItdG9wOiAxcHggc29saWQgI2UwZTBlMDtcbiAgbWFyZ2luOiAwIC0yNHB4IC0yNHB4IC0yNHB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmFmYWZhO1xufVxuXG5tYXQtZGlhbG9nLWFjdGlvbnMgYnV0dG9uIHtcbiAgbWFyZ2luLWxlZnQ6IDhweDtcbn1cblxuLyogRGlhbG9nIFRpdGxlICovXG5oMlttYXQtZGlhbG9nLXRpdGxlXSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogMTJweDtcbiAgbWFyZ2luOiAwIDAgMjBweCAwO1xuICBjb2xvcjogIzMzMztcbiAgZm9udC1zaXplOiAyNHB4O1xuICBmb250LXdlaWdodDogNDAwO1xufVxuXG5oMlttYXQtZGlhbG9nLXRpdGxlXSBtYXQtaWNvbiB7XG4gIGNvbG9yOiAjMTk3NmQyO1xufVxuXG4vKiBEaWFsb2cgQ29udGVudCAqL1xubWF0LWRpYWxvZy1jb250ZW50IHtcbiAgbWF4LWhlaWdodDogNzB2aDtcbiAgb3ZlcmZsb3cteTogYXV0bztcbiAgcGFkZGluZzogMCAyNHB4O1xufVxuXG4vKiBSZXNwb25zaXZlIERlc2lnbiAqL1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XG4gIC5jb21wYW55LWRpYWxvZyB7XG4gICAgbWF4LXdpZHRoOiAxMDAlO1xuICAgIG1hcmdpbjogMDtcbiAgfVxuXG4gIC5mb3JtLXJvdy50d28tY29sdW1ucyB7XG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XG4gIH1cblxuICAuZm9ybS1zZWN0aW9uIHtcbiAgICBwYWRkaW5nOiAxNnB4O1xuICB9XG5cbiAgaDJbbWF0LWRpYWxvZy10aXRsZV0ge1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgfVxufVxuXG4vKiBDdXN0b20gU2Nyb2xsYmFyICovXG5tYXQtZGlhbG9nLWNvbnRlbnQ6Oi13ZWJraXQtc2Nyb2xsYmFyIHtcbiAgd2lkdGg6IDZweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10cmFjayB7XG4gIGJhY2tncm91bmQ6ICNmMWYxZjE7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10aHVtYiB7XG4gIGJhY2tncm91bmQ6ICNjMWMxYzE7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10aHVtYjpob3ZlciB7XG4gIGJhY2tncm91bmQ6ICNhOGE4YTg7XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/components/companies/company-dialog/company-dialog.component.ts":
/*!*********************************************************************************!*\
  !*** ./src/app/components/companies/company-dialog/company-dialog.component.ts ***!
  \*********************************************************************************/
/*! exports provided: CompanyDialogComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "CompanyDialogComponent", function() { return CompanyDialogComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");




var CompanyDialogComponent = /** @class */ (function () {
    function CompanyDialogComponent(fb, dialogRef, data) {
        this.fb = fb;
        this.dialogRef = dialogRef;
        this.data = data;
        this.isEdit = data.isEdit;
        this.companyForm = this.createForm();
    }
    CompanyDialogComponent.prototype.ngOnInit = function () {
        if (this.isEdit && this.data.company) {
            this.companyForm.patchValue(this.data.company);
        }
    };
    CompanyDialogComponent.prototype.createForm = function () {
        return this.fb.group({
            name: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].minLength(2)]],
            industry: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            email: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].email]],
            phone: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            website: [''],
            address: this.fb.group({
                street: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                city: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                state: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                zipCode: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                country: ['USA', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]]
            }),
            foundedYear: [new Date().getFullYear(), [
                    _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required,
                    _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].min(1800),
                    _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].max(new Date().getFullYear())
                ]],
            employeeCount: [0, [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].min(0)]]
        });
    };
    CompanyDialogComponent.prototype.onSubmit = function () {
        if (this.companyForm.valid) {
            var formValue = this.companyForm.value;
            this.dialogRef.close(formValue);
        }
        else {
            this.markFormGroupTouched();
        }
    };
    CompanyDialogComponent.prototype.onCancel = function () {
        this.dialogRef.close();
    };
    CompanyDialogComponent.prototype.markFormGroupTouched = function () {
        var _this = this;
        Object.keys(this.companyForm.controls).forEach(function (key) {
            var control = _this.companyForm.get(key);
            if (control) {
                control.markAsTouched();
                if (control instanceof _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]) {
                    Object.keys(control.controls).forEach(function (nestedKey) {
                        var nestedControl = control.get(nestedKey);
                        if (nestedControl) {
                            nestedControl.markAsTouched();
                        }
                    });
                }
            }
        });
    };
    CompanyDialogComponent.prototype.getErrorMessage = function (fieldName) {
        var control = this.companyForm.get(fieldName);
        if (control && control.hasError('required')) {
            return fieldName.charAt(0).toUpperCase() + fieldName.slice(1) + " is required";
        }
        if (control && control.hasError('email')) {
            return 'Please enter a valid email address';
        }
        if (control && control.hasError('minlength')) {
            return fieldName.charAt(0).toUpperCase() + fieldName.slice(1) + " must be at least " + (control.errors && control.errors['minlength'] ? control.errors['minlength'].requiredLength : 0) + " characters";
        }
        if (control && control.hasError('min')) {
            return "Value must be greater than " + (control.errors && control.errors['min'] ? control.errors['min'].min : 0);
        }
        if (control && control.hasError('max')) {
            return "Value must be less than " + (control.errors && control.errors['max'] ? control.errors['max'].max : 0);
        }
        return '';
    };
    CompanyDialogComponent.prototype.getNestedErrorMessage = function (parentField, childField) {
        var control = this.companyForm.get(parentField + "." + childField);
        if (control && control.hasError('required')) {
            return childField.charAt(0).toUpperCase() + childField.slice(1) + " is required";
        }
        return '';
    };
    CompanyDialogComponent.ctorParameters = function () { return [
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MatDialogRef"] },
        { type: undefined, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"], args: [_angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MAT_DIALOG_DATA"],] }] }
    ]; };
    CompanyDialogComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-company-dialog',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./company-dialog.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/companies/company-dialog/company-dialog.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./company-dialog.component.css */ "./src/app/components/companies/company-dialog/company-dialog.component.css")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(_angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MAT_DIALOG_DATA"]))
    ], CompanyDialogComponent);
    return CompanyDialogComponent;
}());



/***/ }),

/***/ "./src/app/components/dashboard/dashboard.component.css":
/*!**************************************************************!*\
  !*** ./src/app/components/dashboard/dashboard.component.css ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".dashboard-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n}\n\n/* Welcome Card */\n\n.welcome-card {\n  margin-bottom: 30px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  color: white;\n  border-radius: 12px;\n}\n\n.welcome-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.welcome-text h1 {\n  margin: 0 0 10px 0;\n  font-size: 28px;\n  font-weight: 300;\n}\n\n.welcome-text p {\n  margin: 0;\n  opacity: 0.9;\n  font-size: 16px;\n}\n\n.welcome-icon {\n  font-size: 64px;\n  width: 64px;\n  height: 64px;\n  opacity: 0.7;\n}\n\n/* Stats Grid */\n\n.stats-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));\n  gap: 20px;\n  margin-bottom: 30px;\n}\n\n.stat-card {\n  border-radius: 12px;\n  transition: transform 0.3s ease, box-shadow 0.3s ease;\n  cursor: pointer;\n}\n\n.stat-card:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 8px 25px rgba(0,0,0,0.15);\n}\n\n.stat-avatar {\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n}\n\n.avatar-primary {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  color: white;\n}\n\n.avatar-accent {\n  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);\n  color: white;\n}\n\n.avatar-warn {\n  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);\n  color: white;\n}\n\n.stat-value {\n  font-size: 32px;\n  font-weight: bold;\n  color: #333;\n  margin: 10px 0 5px 0;\n}\n\n.stat-description {\n  color: #666;\n  font-size: 14px;\n}\n\n/* Salary Card */\n\n.salary-card {\n  margin-bottom: 30px;\n  border-radius: 12px;\n}\n\n.salary-avatar {\n  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n}\n\n.salary-amount {\n  font-size: 36px;\n  font-weight: bold;\n  color: #11998e;\n  margin: 15px 0 5px 0;\n}\n\n.salary-description {\n  color: #666;\n  margin: 0;\n}\n\n/* Activity Grid */\n\n.activity-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));\n  gap: 20px;\n  margin-bottom: 30px;\n}\n\n.activity-card {\n  border-radius: 12px;\n}\n\n.activity-avatar {\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n}\n\n.employees-avatar {\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  color: white;\n}\n\n.candidates-avatar {\n  background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);\n  color: white;\n}\n\n.header-spacer {\n  flex: 1;\n}\n\n.activity-list {\n  margin-top: 15px;\n}\n\n.activity-item {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  padding: 15px;\n  background-color: #f8f9fa;\n  border-radius: 8px;\n  margin-bottom: 10px;\n  transition: background-color 0.3s ease;\n}\n\n.activity-item:hover {\n  background-color: #e9ecef;\n}\n\n.activity-info {\n  flex: 1;\n}\n\n.activity-name {\n  font-weight: 500;\n  color: #333;\n  margin-bottom: 4px;\n}\n\n.activity-detail {\n  color: #666;\n  font-size: 14px;\n  margin-bottom: 4px;\n}\n\n.activity-company {\n  display: flex;\n  align-items: center;\n  color: #888;\n  font-size: 12px;\n}\n\n/* Companies Card */\n\n.companies-card {\n  border-radius: 12px;\n}\n\n.companies-avatar {\n  background: linear-gradient(135deg, #11998e 0%, #38ef7d 100%);\n  color: white;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 40px;\n  height: 40px;\n}\n\n.companies-grid {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));\n  gap: 20px;\n  margin-top: 15px;\n}\n\n.company-item {\n  padding: 20px;\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n  transition: all 0.3s ease;\n}\n\n.company-item:hover {\n  background-color: #f8f9fa;\n  transform: translateY(-2px);\n  box-shadow: 0 4px 15px rgba(0,0,0,0.1);\n}\n\n.company-info h3 {\n  margin: 0 0 8px 0;\n  color: #333;\n  font-size: 18px;\n}\n\n.company-industry {\n  color: #666;\n  margin: 0 0 8px 0;\n  font-size: 14px;\n}\n\n.company-location {\n  display: flex;\n  align-items: center;\n  color: #888;\n  font-size: 12px;\n}\n\n.company-stats {\n  margin-top: 15px;\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n}\n\n.company-founded {\n  display: flex;\n  align-items: center;\n  color: #888;\n  font-size: 12px;\n}\n\n/* Small Icons */\n\n.small-icon {\n  font-size: 14px;\n  width: 14px;\n  height: 14px;\n  margin-right: 4px;\n}\n\n/* Loading Template */\n\n.loading-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  height: 400px;\n  color: #666;\n}\n\n.loading-container p {\n  margin-top: 20px;\n  font-size: 16px;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .dashboard-container {\n    padding: 10px;\n  }\n\n  .stats-grid {\n    grid-template-columns: 1fr;\n    gap: 15px;\n  }\n\n  .activity-grid {\n    grid-template-columns: 1fr;\n    gap: 15px;\n  }\n\n  .companies-grid {\n    grid-template-columns: 1fr;\n  }\n\n  .welcome-content {\n    flex-direction: column;\n    text-align: center;\n  }\n\n  .welcome-icon {\n    margin-top: 20px;\n  }\n\n  .activity-item {\n    flex-direction: column;\n    align-items: flex-start;\n  }\n\n  .company-stats {\n    flex-direction: column;\n    align-items: flex-start;\n    gap: 10px;\n  }\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9kYXNoYm9hcmQvZGFzaGJvYXJkLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxpQkFBaUI7RUFDakIsY0FBYztFQUNkLGFBQWE7QUFDZjs7QUFFQSxpQkFBaUI7O0FBQ2pCO0VBQ0UsbUJBQW1CO0VBQ25CLDZEQUE2RDtFQUM3RCxZQUFZO0VBQ1osbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLDhCQUE4QjtFQUM5QixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsZUFBZTtFQUNmLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLFNBQVM7RUFDVCxZQUFZO0VBQ1osZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGVBQWU7RUFDZixXQUFXO0VBQ1gsWUFBWTtFQUNaLFlBQVk7QUFDZDs7QUFFQSxlQUFlOztBQUNmO0VBQ0UsYUFBYTtFQUNiLDJEQUEyRDtFQUMzRCxTQUFTO0VBQ1QsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsbUJBQW1CO0VBQ25CLHFEQUFxRDtFQUNyRCxlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsMkJBQTJCO0VBQzNCLHVDQUF1QztBQUN6Qzs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLHVCQUF1QjtFQUN2QixXQUFXO0VBQ1gsWUFBWTtBQUNkOztBQUVBO0VBQ0UsNkRBQTZEO0VBQzdELFlBQVk7QUFDZDs7QUFFQTtFQUNFLDZEQUE2RDtFQUM3RCxZQUFZO0FBQ2Q7O0FBRUE7RUFDRSw2REFBNkQ7RUFDN0QsWUFBWTtBQUNkOztBQUVBO0VBQ0UsZUFBZTtFQUNmLGlCQUFpQjtFQUNqQixXQUFXO0VBQ1gsb0JBQW9CO0FBQ3RCOztBQUVBO0VBQ0UsV0FBVztFQUNYLGVBQWU7QUFDakI7O0FBRUEsZ0JBQWdCOztBQUNoQjtFQUNFLG1CQUFtQjtFQUNuQixtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSw2REFBNkQ7RUFDN0QsWUFBWTtFQUNaLGtCQUFrQjtFQUNsQixhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLHVCQUF1QjtFQUN2QixXQUFXO0VBQ1gsWUFBWTtBQUNkOztBQUVBO0VBQ0UsZUFBZTtFQUNmLGlCQUFpQjtFQUNqQixjQUFjO0VBQ2Qsb0JBQW9CO0FBQ3RCOztBQUVBO0VBQ0UsV0FBVztFQUNYLFNBQVM7QUFDWDs7QUFFQSxrQkFBa0I7O0FBQ2xCO0VBQ0UsYUFBYTtFQUNiLDJEQUEyRDtFQUMzRCxTQUFTO0VBQ1QsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLGFBQWE7RUFDYixtQkFBbUI7RUFDbkIsdUJBQXVCO0VBQ3ZCLFdBQVc7RUFDWCxZQUFZO0FBQ2Q7O0FBRUE7RUFDRSw2REFBNkQ7RUFDN0QsWUFBWTtBQUNkOztBQUVBO0VBQ0UsNkRBQTZEO0VBQzdELFlBQVk7QUFDZDs7QUFFQTtFQUNFLE9BQU87QUFDVDs7QUFFQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLGFBQWE7RUFDYiw4QkFBOEI7RUFDOUIsbUJBQW1CO0VBQ25CLGFBQWE7RUFDYix5QkFBeUI7RUFDekIsa0JBQWtCO0VBQ2xCLG1CQUFtQjtFQUNuQixzQ0FBc0M7QUFDeEM7O0FBRUE7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUE7RUFDRSxPQUFPO0FBQ1Q7O0FBRUE7RUFDRSxnQkFBZ0I7RUFDaEIsV0FBVztFQUNYLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLFdBQVc7RUFDWCxlQUFlO0VBQ2Ysa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixXQUFXO0VBQ1gsZUFBZTtBQUNqQjs7QUFFQSxtQkFBbUI7O0FBQ25CO0VBQ0UsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsNkRBQTZEO0VBQzdELFlBQVk7RUFDWixrQkFBa0I7RUFDbEIsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQix1QkFBdUI7RUFDdkIsV0FBVztFQUNYLFlBQVk7QUFDZDs7QUFFQTtFQUNFLGFBQWE7RUFDYiwyREFBMkQ7RUFDM0QsU0FBUztFQUNULGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLGFBQWE7RUFDYix5QkFBeUI7RUFDekIsa0JBQWtCO0VBQ2xCLHlCQUF5QjtBQUMzQjs7QUFFQTtFQUNFLHlCQUF5QjtFQUN6QiwyQkFBMkI7RUFDM0Isc0NBQXNDO0FBQ3hDOztBQUVBO0VBQ0UsaUJBQWlCO0VBQ2pCLFdBQVc7RUFDWCxlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsV0FBVztFQUNYLGlCQUFpQjtFQUNqQixlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixXQUFXO0VBQ1gsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixhQUFhO0VBQ2IsOEJBQThCO0VBQzlCLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLGFBQWE7RUFDYixtQkFBbUI7RUFDbkIsV0FBVztFQUNYLGVBQWU7QUFDakI7O0FBRUEsZ0JBQWdCOztBQUNoQjtFQUNFLGVBQWU7RUFDZixXQUFXO0VBQ1gsWUFBWTtFQUNaLGlCQUFpQjtBQUNuQjs7QUFFQSxxQkFBcUI7O0FBQ3JCO0VBQ0UsYUFBYTtFQUNiLHNCQUFzQjtFQUN0QixtQkFBbUI7RUFDbkIsdUJBQXVCO0VBQ3ZCLGFBQWE7RUFDYixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxnQkFBZ0I7RUFDaEIsZUFBZTtBQUNqQjs7QUFFQSxzQkFBc0I7O0FBQ3RCO0VBQ0U7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSwwQkFBMEI7SUFDMUIsU0FBUztFQUNYOztFQUVBO0lBQ0UsMEJBQTBCO0lBQzFCLFNBQVM7RUFDWDs7RUFFQTtJQUNFLDBCQUEwQjtFQUM1Qjs7RUFFQTtJQUNFLHNCQUFzQjtJQUN0QixrQkFBa0I7RUFDcEI7O0VBRUE7SUFDRSxnQkFBZ0I7RUFDbEI7O0VBRUE7SUFDRSxzQkFBc0I7SUFDdEIsdUJBQXVCO0VBQ3pCOztFQUVBO0lBQ0Usc0JBQXNCO0lBQ3RCLHVCQUF1QjtJQUN2QixTQUFTO0VBQ1g7QUFDRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvZGFzaGJvYXJkL2Rhc2hib2FyZC5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmRhc2hib2FyZC1jb250YWluZXIge1xuICBtYXgtd2lkdGg6IDEyMDBweDtcbiAgbWFyZ2luOiAwIGF1dG87XG4gIHBhZGRpbmc6IDIwcHg7XG59XG5cbi8qIFdlbGNvbWUgQ2FyZCAqL1xuLndlbGNvbWUtY2FyZCB7XG4gIG1hcmdpbi1ib3R0b206IDMwcHg7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgMTAwJSk7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcbn1cblxuLndlbGNvbWUtY29udGVudCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLndlbGNvbWUtdGV4dCBoMSB7XG4gIG1hcmdpbjogMCAwIDEwcHggMDtcbiAgZm9udC1zaXplOiAyOHB4O1xuICBmb250LXdlaWdodDogMzAwO1xufVxuXG4ud2VsY29tZS10ZXh0IHAge1xuICBtYXJnaW46IDA7XG4gIG9wYWNpdHk6IDAuOTtcbiAgZm9udC1zaXplOiAxNnB4O1xufVxuXG4ud2VsY29tZS1pY29uIHtcbiAgZm9udC1zaXplOiA2NHB4O1xuICB3aWR0aDogNjRweDtcbiAgaGVpZ2h0OiA2NHB4O1xuICBvcGFjaXR5OiAwLjc7XG59XG5cbi8qIFN0YXRzIEdyaWQgKi9cbi5zdGF0cy1ncmlkIHtcbiAgZGlzcGxheTogZ3JpZDtcbiAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiByZXBlYXQoYXV0by1maXQsIG1pbm1heCgyNTBweCwgMWZyKSk7XG4gIGdhcDogMjBweDtcbiAgbWFyZ2luLWJvdHRvbTogMzBweDtcbn1cblxuLnN0YXQtY2FyZCB7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG4gIHRyYW5zaXRpb246IHRyYW5zZm9ybSAwLjNzIGVhc2UsIGJveC1zaGFkb3cgMC4zcyBlYXNlO1xuICBjdXJzb3I6IHBvaW50ZXI7XG59XG5cbi5zdGF0LWNhcmQ6aG92ZXIge1xuICB0cmFuc2Zvcm06IHRyYW5zbGF0ZVkoLTJweCk7XG4gIGJveC1zaGFkb3c6IDAgOHB4IDI1cHggcmdiYSgwLDAsMCwwLjE1KTtcbn1cblxuLnN0YXQtYXZhdGFyIHtcbiAgYm9yZGVyLXJhZGl1czogNTAlO1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgd2lkdGg6IDQwcHg7XG4gIGhlaWdodDogNDBweDtcbn1cblxuLmF2YXRhci1wcmltYXJ5IHtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzY2N2VlYSAwJSwgIzc2NGJhMiAxMDAlKTtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4uYXZhdGFyLWFjY2VudCB7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICNmMDkzZmIgMCUsICNmNTU3NmMgMTAwJSk7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLmF2YXRhci13YXJuIHtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzRmYWNmZSAwJSwgIzAwZjJmZSAxMDAlKTtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4uc3RhdC12YWx1ZSB7XG4gIGZvbnQtc2l6ZTogMzJweDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGNvbG9yOiAjMzMzO1xuICBtYXJnaW46IDEwcHggMCA1cHggMDtcbn1cblxuLnN0YXQtZGVzY3JpcHRpb24ge1xuICBjb2xvcjogIzY2NjtcbiAgZm9udC1zaXplOiAxNHB4O1xufVxuXG4vKiBTYWxhcnkgQ2FyZCAqL1xuLnNhbGFyeS1jYXJkIHtcbiAgbWFyZ2luLWJvdHRvbTogMzBweDtcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcbn1cblxuLnNhbGFyeS1hdmF0YXIge1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjMTE5OThlIDAlLCAjMzhlZjdkIDEwMCUpO1xuICBjb2xvcjogd2hpdGU7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIHdpZHRoOiA0MHB4O1xuICBoZWlnaHQ6IDQwcHg7XG59XG5cbi5zYWxhcnktYW1vdW50IHtcbiAgZm9udC1zaXplOiAzNnB4O1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgY29sb3I6ICMxMTk5OGU7XG4gIG1hcmdpbjogMTVweCAwIDVweCAwO1xufVxuXG4uc2FsYXJ5LWRlc2NyaXB0aW9uIHtcbiAgY29sb3I6ICM2NjY7XG4gIG1hcmdpbjogMDtcbn1cblxuLyogQWN0aXZpdHkgR3JpZCAqL1xuLmFjdGl2aXR5LWdyaWQge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdChhdXRvLWZpdCwgbWlubWF4KDQwMHB4LCAxZnIpKTtcbiAgZ2FwOiAyMHB4O1xuICBtYXJnaW4tYm90dG9tOiAzMHB4O1xufVxuXG4uYWN0aXZpdHktY2FyZCB7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG59XG5cbi5hY3Rpdml0eS1hdmF0YXIge1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB3aWR0aDogNDBweDtcbiAgaGVpZ2h0OiA0MHB4O1xufVxuXG4uZW1wbG95ZWVzLWF2YXRhciB7XG4gIGJhY2tncm91bmQ6IGxpbmVhci1ncmFkaWVudCgxMzVkZWcsICM2NjdlZWEgMCUsICM3NjRiYTIgMTAwJSk7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLmNhbmRpZGF0ZXMtYXZhdGFyIHtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgI2YwOTNmYiAwJSwgI2Y1NTc2YyAxMDAlKTtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4uaGVhZGVyLXNwYWNlciB7XG4gIGZsZXg6IDE7XG59XG5cbi5hY3Rpdml0eS1saXN0IHtcbiAgbWFyZ2luLXRvcDogMTVweDtcbn1cblxuLmFjdGl2aXR5LWl0ZW0ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBqdXN0aWZ5LWNvbnRlbnQ6IHNwYWNlLWJldHdlZW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIHBhZGRpbmc6IDE1cHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmOGY5ZmE7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgbWFyZ2luLWJvdHRvbTogMTBweDtcbiAgdHJhbnNpdGlvbjogYmFja2dyb3VuZC1jb2xvciAwLjNzIGVhc2U7XG59XG5cbi5hY3Rpdml0eS1pdGVtOmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2U5ZWNlZjtcbn1cblxuLmFjdGl2aXR5LWluZm8ge1xuICBmbGV4OiAxO1xufVxuXG4uYWN0aXZpdHktbmFtZSB7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIGNvbG9yOiAjMzMzO1xuICBtYXJnaW4tYm90dG9tOiA0cHg7XG59XG5cbi5hY3Rpdml0eS1kZXRhaWwge1xuICBjb2xvcjogIzY2NjtcbiAgZm9udC1zaXplOiAxNHB4O1xuICBtYXJnaW4tYm90dG9tOiA0cHg7XG59XG5cbi5hY3Rpdml0eS1jb21wYW55IHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgY29sb3I6ICM4ODg7XG4gIGZvbnQtc2l6ZTogMTJweDtcbn1cblxuLyogQ29tcGFuaWVzIENhcmQgKi9cbi5jb21wYW5pZXMtY2FyZCB7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG59XG5cbi5jb21wYW5pZXMtYXZhdGFyIHtcbiAgYmFja2dyb3VuZDogbGluZWFyLWdyYWRpZW50KDEzNWRlZywgIzExOTk4ZSAwJSwgIzM4ZWY3ZCAxMDAlKTtcbiAgY29sb3I6IHdoaXRlO1xuICBib3JkZXItcmFkaXVzOiA1MCU7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICB3aWR0aDogNDBweDtcbiAgaGVpZ2h0OiA0MHB4O1xufVxuXG4uY29tcGFuaWVzLWdyaWQge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IHJlcGVhdChhdXRvLWZpdCwgbWlubWF4KDMwMHB4LCAxZnIpKTtcbiAgZ2FwOiAyMHB4O1xuICBtYXJnaW4tdG9wOiAxNXB4O1xufVxuXG4uY29tcGFueS1pdGVtIHtcbiAgcGFkZGluZzogMjBweDtcbiAgYm9yZGVyOiAxcHggc29saWQgI2UwZTBlMDtcbiAgYm9yZGVyLXJhZGl1czogOHB4O1xuICB0cmFuc2l0aW9uOiBhbGwgMC4zcyBlYXNlO1xufVxuXG4uY29tcGFueS1pdGVtOmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y4ZjlmYTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC0ycHgpO1xuICBib3gtc2hhZG93OiAwIDRweCAxNXB4IHJnYmEoMCwwLDAsMC4xKTtcbn1cblxuLmNvbXBhbnktaW5mbyBoMyB7XG4gIG1hcmdpbjogMCAwIDhweCAwO1xuICBjb2xvcjogIzMzMztcbiAgZm9udC1zaXplOiAxOHB4O1xufVxuXG4uY29tcGFueS1pbmR1c3RyeSB7XG4gIGNvbG9yOiAjNjY2O1xuICBtYXJnaW46IDAgMCA4cHggMDtcbiAgZm9udC1zaXplOiAxNHB4O1xufVxuXG4uY29tcGFueS1sb2NhdGlvbiB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGNvbG9yOiAjODg4O1xuICBmb250LXNpemU6IDEycHg7XG59XG5cbi5jb21wYW55LXN0YXRzIHtcbiAgbWFyZ2luLXRvcDogMTVweDtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xufVxuXG4uY29tcGFueS1mb3VuZGVkIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgY29sb3I6ICM4ODg7XG4gIGZvbnQtc2l6ZTogMTJweDtcbn1cblxuLyogU21hbGwgSWNvbnMgKi9cbi5zbWFsbC1pY29uIHtcbiAgZm9udC1zaXplOiAxNHB4O1xuICB3aWR0aDogMTRweDtcbiAgaGVpZ2h0OiAxNHB4O1xuICBtYXJnaW4tcmlnaHQ6IDRweDtcbn1cblxuLyogTG9hZGluZyBUZW1wbGF0ZSAqL1xuLmxvYWRpbmctY29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG4gIGhlaWdodDogNDAwcHg7XG4gIGNvbG9yOiAjNjY2O1xufVxuXG4ubG9hZGluZy1jb250YWluZXIgcCB7XG4gIG1hcmdpbi10b3A6IDIwcHg7XG4gIGZvbnQtc2l6ZTogMTZweDtcbn1cblxuLyogUmVzcG9uc2l2ZSBEZXNpZ24gKi9cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuZGFzaGJvYXJkLWNvbnRhaW5lciB7XG4gICAgcGFkZGluZzogMTBweDtcbiAgfVxuXG4gIC5zdGF0cy1ncmlkIHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcbiAgICBnYXA6IDE1cHg7XG4gIH1cblxuICAuYWN0aXZpdHktZ3JpZCB7XG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XG4gICAgZ2FwOiAxNXB4O1xuICB9XG5cbiAgLmNvbXBhbmllcy1ncmlkIHtcbiAgICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjtcbiAgfVxuXG4gIC53ZWxjb21lLWNvbnRlbnQge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xuICB9XG5cbiAgLndlbGNvbWUtaWNvbiB7XG4gICAgbWFyZ2luLXRvcDogMjBweDtcbiAgfVxuXG4gIC5hY3Rpdml0eS1pdGVtIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBmbGV4LXN0YXJ0O1xuICB9XG5cbiAgLmNvbXBhbnktc3RhdHMge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IGZsZXgtc3RhcnQ7XG4gICAgZ2FwOiAxMHB4O1xuICB9XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/components/dashboard/dashboard.component.ts":
/*!*************************************************************!*\
  !*** ./src/app/components/dashboard/dashboard.component.ts ***!
  \*************************************************************/
/*! exports provided: DashboardComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DashboardComponent", function() { return DashboardComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _services_hr_database_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../services/hr-database.service */ "./src/app/services/hr-database.service.ts");



var DashboardComponent = /** @class */ (function () {
    function DashboardComponent(hrService) {
        this.hrService = hrService;
        this.stats = null;
        this.recentEmployees = [];
        this.recentCandidates = [];
        this.companies = [];
        this.loading = true;
        this.statCards = [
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
    }
    DashboardComponent.prototype.ngOnInit = function () {
        this.loadDashboardData();
    };
    DashboardComponent.prototype.loadDashboardData = function () {
        var _this = this;
        this.hrService.getHRStats().subscribe(function (statsRes) {
            if (statsRes.success) {
                _this.stats = statsRes.data;
                _this.updateStatCards();
            }
        });
        this.hrService.getEmployees().subscribe(function (employeesRes) {
            if (employeesRes.success) {
                var employees = employeesRes.data;
                _this.recentEmployees = employees.slice(-3);
            }
        });
        this.hrService.getCandidates().subscribe(function (candidatesRes) {
            if (candidatesRes.success) {
                var candidates = candidatesRes.data;
                _this.recentCandidates = candidates.slice(-3);
            }
        });
        this.hrService.getCompanies().subscribe(function (companiesRes) {
            if (companiesRes.success) {
                _this.companies = companiesRes.data;
            }
            _this.loading = false;
        });
    };
    DashboardComponent.prototype.updateStatCards = function () {
        if (this.stats) {
            this.statCards[0].value = this.stats.totalEmployees;
            this.statCards[1].value = this.stats.totalCompanies;
            this.statCards[2].value = this.stats.activeApplications;
            this.statCards[3].value = this.stats.totalDepartments;
        }
    };
    DashboardComponent.prototype.getCompanyName = function (companyId) {
        var company = this.companies.find(function (c) { return c.id === companyId; });
        return company ? company.name : 'Unknown';
    };
    DashboardComponent.prototype.getStatusColor = function (status) {
        var statusColors = {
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
    };
    DashboardComponent.ctorParameters = function () { return [
        { type: _services_hr_database_service__WEBPACK_IMPORTED_MODULE_2__["HrDatabaseService"] }
    ]; };
    DashboardComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-dashboard',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./dashboard.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/dashboard/dashboard.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./dashboard.component.css */ "./src/app/components/dashboard/dashboard.component.css")).default]
        })
    ], DashboardComponent);
    return DashboardComponent;
}());



/***/ }),

/***/ "./src/app/components/departments/department-dialog/department-dialog.component.css":
/*!******************************************************************************************!*\
  !*** ./src/app/components/departments/department-dialog/department-dialog.component.css ***!
  \******************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".department-dialog {\n  max-width: 500px;\n  width: 100%;\n}\n\n.department-form {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n\n.form-section {\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n  padding: 20px;\n  background-color: #fafafa;\n}\n\n.form-section h3 {\n  margin: 0 0 16px 0;\n  color: #333;\n  font-size: 18px;\n  font-weight: 500;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.form-section h3::before {\n  content: '';\n  width: 4px;\n  height: 20px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  border-radius: 2px;\n}\n\n.form-row {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.form-row:last-child {\n  margin-bottom: 0;\n}\n\n.full-width {\n  width: 100%;\n}\n\n/* Material Form Field Customization */\n\nmat-form-field {\n  font-size: 14px;\n}\n\nmat-form-field mat-label {\n  color: #666;\n}\n\nmat-form-field.mat-focused mat-label {\n  color: #1976d2;\n}\n\nmat-form-field .mat-form-field-outline-thick {\n  color: #1976d2;\n}\n\nmat-form-field mat-error {\n  font-size: 12px;\n  color: #f44336;\n}\n\nmat-form-field mat-hint {\n  font-size: 11px;\n  color: #999;\n}\n\n/* Dialog Actions */\n\nmat-dialog-actions {\n  padding: 16px 24px;\n  border-top: 1px solid #e0e0e0;\n  margin: 0 -24px -24px -24px;\n  background-color: #fafafa;\n}\n\nmat-dialog-actions button {\n  margin-left: 8px;\n}\n\n/* Dialog Title */\n\nh2[mat-dialog-title] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 0 20px 0;\n  color: #333;\n  font-size: 24px;\n  font-weight: 400;\n}\n\nh2[mat-dialog-title] mat-icon {\n  color: #1976d2;\n}\n\n/* Dialog Content */\n\nmat-dialog-content {\n  max-height: 70vh;\n  overflow-y: auto;\n  padding: 0 24px;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .department-dialog {\n    max-width: 100%;\n    margin: 0;\n  }\n\n  .form-section {\n    padding: 16px;\n  }\n\n  h2[mat-dialog-title] {\n    font-size: 20px;\n  }\n}\n\n/* Custom Scrollbar */\n\nmat-dialog-content::-webkit-scrollbar {\n  width: 6px;\n}\n\nmat-dialog-content::-webkit-scrollbar-track {\n  background: #f1f1f1;\n  border-radius: 3px;\n}\n\nmat-dialog-content::-webkit-scrollbar-thumb {\n  background: #c1c1c1;\n  border-radius: 3px;\n}\n\nmat-dialog-content::-webkit-scrollbar-thumb:hover {\n  background: #a8a8a8;\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9kZXBhcnRtZW50cy9kZXBhcnRtZW50LWRpYWxvZy9kZXBhcnRtZW50LWRpYWxvZy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsZ0JBQWdCO0VBQ2hCLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGFBQWE7RUFDYixzQkFBc0I7RUFDdEIsU0FBUztBQUNYOztBQUVBO0VBQ0UseUJBQXlCO0VBQ3pCLGtCQUFrQjtFQUNsQixhQUFhO0VBQ2IseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFdBQVc7RUFDWCxlQUFlO0VBQ2YsZ0JBQWdCO0VBQ2hCLGFBQWE7RUFDYixtQkFBbUI7RUFDbkIsUUFBUTtBQUNWOztBQUVBO0VBQ0UsV0FBVztFQUNYLFVBQVU7RUFDVixZQUFZO0VBQ1osNkRBQTZEO0VBQzdELGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGFBQWE7RUFDYixTQUFTO0VBQ1QsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsV0FBVztBQUNiOztBQUVBLHNDQUFzQzs7QUFDdEM7RUFDRSxlQUFlO0FBQ2pCOztBQUVBO0VBQ0UsV0FBVztBQUNiOztBQUVBO0VBQ0UsY0FBYztBQUNoQjs7QUFFQTtFQUNFLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSxlQUFlO0VBQ2YsY0FBYztBQUNoQjs7QUFFQTtFQUNFLGVBQWU7RUFDZixXQUFXO0FBQ2I7O0FBRUEsbUJBQW1COztBQUNuQjtFQUNFLGtCQUFrQjtFQUNsQiw2QkFBNkI7RUFDN0IsMkJBQTJCO0VBQzNCLHlCQUF5QjtBQUMzQjs7QUFFQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQSxpQkFBaUI7O0FBQ2pCO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixTQUFTO0VBQ1Qsa0JBQWtCO0VBQ2xCLFdBQVc7RUFDWCxlQUFlO0VBQ2YsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsY0FBYztBQUNoQjs7QUFFQSxtQkFBbUI7O0FBQ25CO0VBQ0UsZ0JBQWdCO0VBQ2hCLGdCQUFnQjtFQUNoQixlQUFlO0FBQ2pCOztBQUVBLHNCQUFzQjs7QUFDdEI7RUFDRTtJQUNFLGVBQWU7SUFDZixTQUFTO0VBQ1g7O0VBRUE7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxlQUFlO0VBQ2pCO0FBQ0Y7O0FBRUEscUJBQXFCOztBQUNyQjtFQUNFLFVBQVU7QUFDWjs7QUFFQTtFQUNFLG1CQUFtQjtFQUNuQixrQkFBa0I7QUFDcEI7O0FBRUE7RUFDRSxtQkFBbUI7RUFDbkIsa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0UsbUJBQW1CO0FBQ3JCIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9kZXBhcnRtZW50cy9kZXBhcnRtZW50LWRpYWxvZy9kZXBhcnRtZW50LWRpYWxvZy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmRlcGFydG1lbnQtZGlhbG9nIHtcbiAgbWF4LXdpZHRoOiA1MDBweDtcbiAgd2lkdGg6IDEwMCU7XG59XG5cbi5kZXBhcnRtZW50LWZvcm0ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDI0cHg7XG59XG5cbi5mb3JtLXNlY3Rpb24ge1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTBlMGUwO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIHBhZGRpbmc6IDIwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmYWZhZmE7XG59XG5cbi5mb3JtLXNlY3Rpb24gaDMge1xuICBtYXJnaW46IDAgMCAxNnB4IDA7XG4gIGNvbG9yOiAjMzMzO1xuICBmb250LXNpemU6IDE4cHg7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogOHB4O1xufVxuXG4uZm9ybS1zZWN0aW9uIGgzOjpiZWZvcmUge1xuICBjb250ZW50OiAnJztcbiAgd2lkdGg6IDRweDtcbiAgaGVpZ2h0OiAyMHB4O1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNjY3ZWVhIDAlLCAjNzY0YmEyIDEwMCUpO1xuICBib3JkZXItcmFkaXVzOiAycHg7XG59XG5cbi5mb3JtLXJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogMTZweDtcbiAgbWFyZ2luLWJvdHRvbTogMTZweDtcbn1cblxuLmZvcm0tcm93Omxhc3QtY2hpbGQge1xuICBtYXJnaW4tYm90dG9tOiAwO1xufVxuXG4uZnVsbC13aWR0aCB7XG4gIHdpZHRoOiAxMDAlO1xufVxuXG4vKiBNYXRlcmlhbCBGb3JtIEZpZWxkIEN1c3RvbWl6YXRpb24gKi9cbm1hdC1mb3JtLWZpZWxkIHtcbiAgZm9udC1zaXplOiAxNHB4O1xufVxuXG5tYXQtZm9ybS1maWVsZCBtYXQtbGFiZWwge1xuICBjb2xvcjogIzY2Njtcbn1cblxubWF0LWZvcm0tZmllbGQubWF0LWZvY3VzZWQgbWF0LWxhYmVsIHtcbiAgY29sb3I6ICMxOTc2ZDI7XG59XG5cbm1hdC1mb3JtLWZpZWxkIC5tYXQtZm9ybS1maWVsZC1vdXRsaW5lLXRoaWNrIHtcbiAgY29sb3I6ICMxOTc2ZDI7XG59XG5cbm1hdC1mb3JtLWZpZWxkIG1hdC1lcnJvciB7XG4gIGZvbnQtc2l6ZTogMTJweDtcbiAgY29sb3I6ICNmNDQzMzY7XG59XG5cbm1hdC1mb3JtLWZpZWxkIG1hdC1oaW50IHtcbiAgZm9udC1zaXplOiAxMXB4O1xuICBjb2xvcjogIzk5OTtcbn1cblxuLyogRGlhbG9nIEFjdGlvbnMgKi9cbm1hdC1kaWFsb2ctYWN0aW9ucyB7XG4gIHBhZGRpbmc6IDE2cHggMjRweDtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNlMGUwZTA7XG4gIG1hcmdpbjogMCAtMjRweCAtMjRweCAtMjRweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZhZmFmYTtcbn1cblxubWF0LWRpYWxvZy1hY3Rpb25zIGJ1dHRvbiB7XG4gIG1hcmdpbi1sZWZ0OiA4cHg7XG59XG5cbi8qIERpYWxvZyBUaXRsZSAqL1xuaDJbbWF0LWRpYWxvZy10aXRsZV0ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDEycHg7XG4gIG1hcmdpbjogMCAwIDIwcHggMDtcbiAgY29sb3I6ICMzMzM7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbn1cblxuaDJbbWF0LWRpYWxvZy10aXRsZV0gbWF0LWljb24ge1xuICBjb2xvcjogIzE5NzZkMjtcbn1cblxuLyogRGlhbG9nIENvbnRlbnQgKi9cbm1hdC1kaWFsb2ctY29udGVudCB7XG4gIG1heC1oZWlnaHQ6IDcwdmg7XG4gIG92ZXJmbG93LXk6IGF1dG87XG4gIHBhZGRpbmc6IDAgMjRweDtcbn1cblxuLyogUmVzcG9uc2l2ZSBEZXNpZ24gKi9cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuZGVwYXJ0bWVudC1kaWFsb2cge1xuICAgIG1heC13aWR0aDogMTAwJTtcbiAgICBtYXJnaW46IDA7XG4gIH1cblxuICAuZm9ybS1zZWN0aW9uIHtcbiAgICBwYWRkaW5nOiAxNnB4O1xuICB9XG5cbiAgaDJbbWF0LWRpYWxvZy10aXRsZV0ge1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgfVxufVxuXG4vKiBDdXN0b20gU2Nyb2xsYmFyICovXG5tYXQtZGlhbG9nLWNvbnRlbnQ6Oi13ZWJraXQtc2Nyb2xsYmFyIHtcbiAgd2lkdGg6IDZweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10cmFjayB7XG4gIGJhY2tncm91bmQ6ICNmMWYxZjE7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10aHVtYiB7XG4gIGJhY2tncm91bmQ6ICNjMWMxYzE7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10aHVtYjpob3ZlciB7XG4gIGJhY2tncm91bmQ6ICNhOGE4YTg7XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/components/departments/department-dialog/department-dialog.component.ts":
/*!*****************************************************************************************!*\
  !*** ./src/app/components/departments/department-dialog/department-dialog.component.ts ***!
  \*****************************************************************************************/
/*! exports provided: DepartmentDialogComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DepartmentDialogComponent", function() { return DepartmentDialogComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");




var DepartmentDialogComponent = /** @class */ (function () {
    function DepartmentDialogComponent(fb, dialogRef, data) {
        this.fb = fb;
        this.dialogRef = dialogRef;
        this.data = data;
        this.companies = [];
        this.isEdit = data.isEdit;
        this.companies = data.companies;
        this.departmentForm = this.createForm();
    }
    DepartmentDialogComponent.prototype.ngOnInit = function () {
        if (this.isEdit && this.data.department) {
            this.departmentForm.patchValue(this.data.department);
        }
    };
    DepartmentDialogComponent.prototype.createForm = function () {
        return this.fb.group({
            name: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].minLength(2)]],
            description: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].minLength(10)]],
            companyId: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            budget: [0, [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].min(0)]],
            managerId: ['']
        });
    };
    DepartmentDialogComponent.prototype.onSubmit = function () {
        if (this.departmentForm.valid) {
            var formValue = this.departmentForm.value;
            this.dialogRef.close(formValue);
        }
        else {
            this.markFormGroupTouched();
        }
    };
    DepartmentDialogComponent.prototype.onCancel = function () {
        this.dialogRef.close();
    };
    DepartmentDialogComponent.prototype.markFormGroupTouched = function () {
        var _this = this;
        Object.keys(this.departmentForm.controls).forEach(function (key) {
            var control = _this.departmentForm.get(key);
            if (control) {
                control.markAsTouched();
            }
        });
    };
    DepartmentDialogComponent.prototype.getErrorMessage = function (fieldName) {
        var control = this.departmentForm.get(fieldName);
        if (control && control.hasError('required')) {
            return fieldName.charAt(0).toUpperCase() + fieldName.slice(1) + " is required";
        }
        if (control && control.hasError('minlength')) {
            return fieldName.charAt(0).toUpperCase() + fieldName.slice(1) + " must be at least " + (control.errors && control.errors['minlength'] ? control.errors['minlength'].requiredLength : 0) + " characters";
        }
        if (control && control.hasError('min')) {
            return "Value must be greater than " + (control.errors && control.errors['min'] ? control.errors['min'].min : 0);
        }
        return '';
    };
    DepartmentDialogComponent.ctorParameters = function () { return [
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MatDialogRef"] },
        { type: undefined, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"], args: [_angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MAT_DIALOG_DATA"],] }] }
    ]; };
    DepartmentDialogComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-department-dialog',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./department-dialog.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/departments/department-dialog/department-dialog.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./department-dialog.component.css */ "./src/app/components/departments/department-dialog/department-dialog.component.css")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(_angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MAT_DIALOG_DATA"]))
    ], DepartmentDialogComponent);
    return DepartmentDialogComponent;
}());



/***/ }),

/***/ "./src/app/components/departments/departments.component.css":
/*!******************************************************************!*\
  !*** ./src/app/components/departments/departments.component.css ***!
  \******************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".departments-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n}\n\n.page-header {\n  margin-bottom: 24px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.header-info h1 {\n  display: flex;\n  align-items: center;\n  margin: 0 0 8px 0;\n  font-size: 28px;\n  font-weight: 400;\n  color: #333;\n}\n\n.header-icon {\n  margin-right: 12px;\n  color: #1976d2;\n}\n\n.header-info p {\n  margin: 0;\n  color: #666;\n  font-size: 16px;\n}\n\n.add-button {\n  border-radius: 8px;\n  font-weight: 500;\n}\n\n.search-card {\n  margin-bottom: 24px;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.search-container {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n\n.search-field {\n  flex: 1;\n  min-width: 300px;\n}\n\n.search-info {\n  display: flex;\n  align-items: center;\n}\n\n.table-card {\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.table-container {\n  overflow-x: auto;\n}\n\n.departments-table {\n  width: 100%;\n  min-width: 700px;\n}\n\n.department-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.department-name {\n  font-weight: 500;\n  color: #333;\n}\n\n.description-cell {\n  color: #666;\n  max-width: 200px;\n  overflow: hidden;\n  text-overflow: ellipsis;\n  white-space: nowrap;\n}\n\n.company-cell,\n.budget-cell {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #666;\n}\n\n.small-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.actions-cell {\n  display: flex;\n  gap: 8px;\n}\n\n.table-row:hover {\n  background-color: #f5f5f5;\n}\n\n.table-paginator {\n  border-top: 1px solid #e0e0e0;\n}\n\n.loading-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  color: #666;\n}\n\n.loading-container p {\n  margin-top: 16px;\n  font-size: 14px;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .departments-container {\n    padding: 16px;\n  }\n\n  .header-content {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .search-container {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .search-field {\n    min-width: auto;\n  }\n\n  .departments-table {\n    min-width: 500px;\n  }\n\n  .actions-cell {\n    flex-direction: column;\n  }\n\n  .description-cell {\n    max-width: 150px;\n  }\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9kZXBhcnRtZW50cy9kZXBhcnRtZW50cy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsaUJBQWlCO0VBQ2pCLGNBQWM7RUFDZCxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsOEJBQThCO0VBQzlCLG1CQUFtQjtFQUNuQixlQUFlO0VBQ2YsU0FBUztBQUNYOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixpQkFBaUI7RUFDakIsZUFBZTtFQUNmLGdCQUFnQjtFQUNoQixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsY0FBYztBQUNoQjs7QUFFQTtFQUNFLFNBQVM7RUFDVCxXQUFXO0VBQ1gsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxtQkFBbUI7RUFDbkIsbUJBQW1CO0VBQ25CLHFDQUFxQztBQUN2Qzs7QUFFQTtFQUNFLGFBQWE7RUFDYixtQkFBbUI7RUFDbkIsU0FBUztFQUNULGVBQWU7QUFDakI7O0FBRUE7RUFDRSxPQUFPO0VBQ1AsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLG1CQUFtQjtFQUNuQixxQ0FBcUM7QUFDdkM7O0FBRUE7RUFDRSxnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxXQUFXO0VBQ1gsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLHNCQUFzQjtFQUN0QixRQUFRO0FBQ1Y7O0FBRUE7RUFDRSxnQkFBZ0I7RUFDaEIsV0FBVztBQUNiOztBQUVBO0VBQ0UsV0FBVztFQUNYLGdCQUFnQjtFQUNoQixnQkFBZ0I7RUFDaEIsdUJBQXVCO0VBQ3ZCLG1CQUFtQjtBQUNyQjs7QUFFQTs7RUFFRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLFFBQVE7RUFDUixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxlQUFlO0VBQ2YsV0FBVztFQUNYLFlBQVk7QUFDZDs7QUFFQTtFQUNFLGFBQWE7RUFDYixRQUFRO0FBQ1Y7O0FBRUE7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUE7RUFDRSw2QkFBNkI7QUFDL0I7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isc0JBQXNCO0VBQ3RCLG1CQUFtQjtFQUNuQix1QkFBdUI7RUFDdkIsa0JBQWtCO0VBQ2xCLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixlQUFlO0FBQ2pCOztBQUVBLHNCQUFzQjs7QUFDdEI7RUFDRTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLHNCQUFzQjtJQUN0QixvQkFBb0I7RUFDdEI7O0VBRUE7SUFDRSxzQkFBc0I7SUFDdEIsb0JBQW9CO0VBQ3RCOztFQUVBO0lBQ0UsZUFBZTtFQUNqQjs7RUFFQTtJQUNFLGdCQUFnQjtFQUNsQjs7RUFFQTtJQUNFLHNCQUFzQjtFQUN4Qjs7RUFFQTtJQUNFLGdCQUFnQjtFQUNsQjtBQUNGIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9kZXBhcnRtZW50cy9kZXBhcnRtZW50cy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmRlcGFydG1lbnRzLWNvbnRhaW5lciB7XG4gIG1heC13aWR0aDogMTIwMHB4O1xuICBtYXJnaW46IDAgYXV0bztcbiAgcGFkZGluZzogMjBweDtcbn1cblxuLnBhZ2UtaGVhZGVyIHtcbiAgbWFyZ2luLWJvdHRvbTogMjRweDtcbn1cblxuLmhlYWRlci1jb250ZW50IHtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBmbGV4LXdyYXA6IHdyYXA7XG4gIGdhcDogMTZweDtcbn1cblxuLmhlYWRlci1pbmZvIGgxIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luOiAwIDAgOHB4IDA7XG4gIGZvbnQtc2l6ZTogMjhweDtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgY29sb3I6ICMzMzM7XG59XG5cbi5oZWFkZXItaWNvbiB7XG4gIG1hcmdpbi1yaWdodDogMTJweDtcbiAgY29sb3I6ICMxOTc2ZDI7XG59XG5cbi5oZWFkZXItaW5mbyBwIHtcbiAgbWFyZ2luOiAwO1xuICBjb2xvcjogIzY2NjtcbiAgZm9udC1zaXplOiAxNnB4O1xufVxuXG4uYWRkLWJ1dHRvbiB7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbn1cblxuLnNlYXJjaC1jYXJkIHtcbiAgbWFyZ2luLWJvdHRvbTogMjRweDtcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwwLDAsMC4xKTtcbn1cblxuLnNlYXJjaC1jb250YWluZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDIwcHg7XG4gIGZsZXgtd3JhcDogd3JhcDtcbn1cblxuLnNlYXJjaC1maWVsZCB7XG4gIGZsZXg6IDE7XG4gIG1pbi13aWR0aDogMzAwcHg7XG59XG5cbi5zZWFyY2gtaW5mbyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG59XG5cbi50YWJsZS1jYXJkIHtcbiAgYm9yZGVyLXJhZGl1czogMTJweDtcbiAgYm94LXNoYWRvdzogMCAycHggOHB4IHJnYmEoMCwwLDAsMC4xKTtcbn1cblxuLnRhYmxlLWNvbnRhaW5lciB7XG4gIG92ZXJmbG93LXg6IGF1dG87XG59XG5cbi5kZXBhcnRtZW50cy10YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBtaW4td2lkdGg6IDcwMHB4O1xufVxuXG4uZGVwYXJ0bWVudC1jZWxsIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgZ2FwOiA0cHg7XG59XG5cbi5kZXBhcnRtZW50LW5hbWUge1xuICBmb250LXdlaWdodDogNTAwO1xuICBjb2xvcjogIzMzMztcbn1cblxuLmRlc2NyaXB0aW9uLWNlbGwge1xuICBjb2xvcjogIzY2NjtcbiAgbWF4LXdpZHRoOiAyMDBweDtcbiAgb3ZlcmZsb3c6IGhpZGRlbjtcbiAgdGV4dC1vdmVyZmxvdzogZWxsaXBzaXM7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59XG5cbi5jb21wYW55LWNlbGwsXG4uYnVkZ2V0LWNlbGwge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDhweDtcbiAgY29sb3I6ICM2NjY7XG59XG5cbi5zbWFsbC1pY29uIHtcbiAgZm9udC1zaXplOiAxNnB4O1xuICB3aWR0aDogMTZweDtcbiAgaGVpZ2h0OiAxNnB4O1xufVxuXG4uYWN0aW9ucy1jZWxsIHtcbiAgZGlzcGxheTogZmxleDtcbiAgZ2FwOiA4cHg7XG59XG5cbi50YWJsZS1yb3c6aG92ZXIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjVmNWY1O1xufVxuXG4udGFibGUtcGFnaW5hdG9yIHtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNlMGUwZTA7XG59XG5cbi5sb2FkaW5nLWNvbnRhaW5lciB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGp1c3RpZnktY29udGVudDogY2VudGVyO1xuICBwYWRkaW5nOiA2MHB4IDIwcHg7XG4gIGNvbG9yOiAjNjY2O1xufVxuXG4ubG9hZGluZy1jb250YWluZXIgcCB7XG4gIG1hcmdpbi10b3A6IDE2cHg7XG4gIGZvbnQtc2l6ZTogMTRweDtcbn1cblxuLyogUmVzcG9uc2l2ZSBEZXNpZ24gKi9cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuZGVwYXJ0bWVudHMtY29udGFpbmVyIHtcbiAgICBwYWRkaW5nOiAxNnB4O1xuICB9XG5cbiAgLmhlYWRlci1jb250ZW50IHtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICAgIGFsaWduLWl0ZW1zOiBzdHJldGNoO1xuICB9XG5cbiAgLnNlYXJjaC1jb250YWluZXIge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIH1cblxuICAuc2VhcmNoLWZpZWxkIHtcbiAgICBtaW4td2lkdGg6IGF1dG87XG4gIH1cblxuICAuZGVwYXJ0bWVudHMtdGFibGUge1xuICAgIG1pbi13aWR0aDogNTAwcHg7XG4gIH1cblxuICAuYWN0aW9ucy1jZWxsIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB9XG5cbiAgLmRlc2NyaXB0aW9uLWNlbGwge1xuICAgIG1heC13aWR0aDogMTUwcHg7XG4gIH1cbn1cbiJdfQ== */");

/***/ }),

/***/ "./src/app/components/departments/departments.component.ts":
/*!*****************************************************************!*\
  !*** ./src/app/components/departments/departments.component.ts ***!
  \*****************************************************************/
/*! exports provided: DepartmentsComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "DepartmentsComponent", function() { return DepartmentsComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/table */ "./node_modules/@angular/material/esm5/table.es5.js");
/* harmony import */ var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/paginator */ "./node_modules/@angular/material/esm5/paginator.es5.js");
/* harmony import */ var _angular_material_sort__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/sort */ "./node_modules/@angular/material/esm5/sort.es5.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/snack-bar */ "./node_modules/@angular/material/esm5/snack-bar.es5.js");
/* harmony import */ var _services_hr_database_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/hr-database.service */ "./src/app/services/hr-database.service.ts");
/* harmony import */ var _department_dialog_department_dialog_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./department-dialog/department-dialog.component */ "./src/app/components/departments/department-dialog/department-dialog.component.ts");









var DepartmentsComponent = /** @class */ (function () {
    function DepartmentsComponent(hrService, dialog, snackBar) {
        this.hrService = hrService;
        this.dialog = dialog;
        this.snackBar = snackBar;
        this.displayedColumns = ['name', 'description', 'company', 'budget', 'actions'];
        this.dataSource = new _angular_material_table__WEBPACK_IMPORTED_MODULE_2__["MatTableDataSource"]([]);
        this.companies = [];
        this.loading = true;
        this.searchTerm = '';
    }
    DepartmentsComponent.prototype.ngOnInit = function () {
        this.loadData();
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.setupFilter();
    };
    DepartmentsComponent.prototype.setupFilter = function () {
        var _this = this;
        this.dataSource.filterPredicate = function (data, filter) {
            var searchText = filter.toLowerCase();
            var companyName = _this.getCompanyName(data.companyId).toLowerCase();
            return data.name.toLowerCase().includes(searchText) ||
                data.description.toLowerCase().includes(searchText) ||
                companyName.includes(searchText);
        };
    };
    DepartmentsComponent.prototype.applyFilter = function () {
        this.dataSource.filter = this.searchTerm.trim().toLowerCase();
        if (this.dataSource.paginator) {
            this.dataSource.paginator.firstPage();
        }
    };
    DepartmentsComponent.prototype.loadData = function () {
        var _this = this;
        this.loading = true;
        this.hrService.getDepartments().subscribe(function (response) {
            if (response.success) {
                _this.dataSource.data = response.data;
            }
        });
        this.hrService.getCompanies().subscribe(function (response) {
            if (response.success) {
                _this.companies = response.data;
            }
            _this.loading = false;
        });
    };
    DepartmentsComponent.prototype.getCompanyName = function (companyId) {
        var company = this.companies.find(function (c) { return c.id === companyId; });
        return company ? company.name : 'Unknown Company';
    };
    DepartmentsComponent.prototype.openCreateDialog = function () {
        var _this = this;
        var dialogRef = this.dialog.open(_department_dialog_department_dialog_component__WEBPACK_IMPORTED_MODULE_8__["DepartmentDialogComponent"], {
            width: '500px',
            data: { department: null, isEdit: false, companies: this.companies }
        });
        dialogRef.afterClosed().subscribe(function (result) {
            if (result) {
                _this.createDepartment(result);
            }
        });
    };
    DepartmentsComponent.prototype.openEditDialog = function (department) {
        var _this = this;
        var dialogRef = this.dialog.open(_department_dialog_department_dialog_component__WEBPACK_IMPORTED_MODULE_8__["DepartmentDialogComponent"], {
            width: '500px',
            data: { department: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, department), isEdit: true, companies: this.companies }
        });
        dialogRef.afterClosed().subscribe(function (result) {
            if (result) {
                _this.updateDepartment(department.id, result);
            }
        });
    };
    DepartmentsComponent.prototype.createDepartment = function (departmentData) {
        var _this = this;
        this.hrService.createDepartment(departmentData).subscribe(function (response) {
            if (response.success) {
                _this.showSnackBar('Department created successfully', 'success');
                _this.loadData();
            }
            else {
                _this.showSnackBar('Failed to create department', 'error');
            }
        });
    };
    DepartmentsComponent.prototype.updateDepartment = function (id, departmentData) {
        var _this = this;
        this.hrService.updateDepartment(id, departmentData).subscribe(function (response) {
            if (response.success) {
                _this.showSnackBar('Department updated successfully', 'success');
                _this.loadData();
            }
            else {
                _this.showSnackBar('Failed to update department', 'error');
            }
        });
    };
    DepartmentsComponent.prototype.deleteDepartment = function (department) {
        var _this = this;
        if (confirm("Are you sure you want to delete " + department.name + "?")) {
            this.hrService.deleteDepartment(department.id).subscribe(function (response) {
                if (response.success) {
                    _this.showSnackBar('Department deleted successfully', 'success');
                    _this.loadData();
                }
                else {
                    _this.showSnackBar('Failed to delete department', 'error');
                }
            });
        }
    };
    DepartmentsComponent.prototype.showSnackBar = function (message, type) {
        this.snackBar.open(message, 'Close', {
            duration: 3000,
            panelClass: type === 'success' ? 'success-snackbar' : 'error-snackbar'
        });
    };
    DepartmentsComponent.ctorParameters = function () { return [
        { type: _services_hr_database_service__WEBPACK_IMPORTED_MODULE_7__["HrDatabaseService"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__["MatDialog"] },
        { type: _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_6__["MatSnackBar"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_3__["MatPaginator"], { static: true })
    ], DepartmentsComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_4__["MatSort"], { static: true })
    ], DepartmentsComponent.prototype, "sort", void 0);
    DepartmentsComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-departments',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./departments.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/departments/departments.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./departments.component.css */ "./src/app/components/departments/departments.component.css")).default]
        })
    ], DepartmentsComponent);
    return DepartmentsComponent;
}());



/***/ }),

/***/ "./src/app/components/employees/employee-dialog/employee-dialog.component.css":
/*!************************************************************************************!*\
  !*** ./src/app/components/employees/employee-dialog/employee-dialog.component.css ***!
  \************************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".employee-dialog {\n  max-width: 700px;\n  width: 100%;\n}\n\n.employee-form {\n  display: flex;\n  flex-direction: column;\n  gap: 24px;\n}\n\n.form-section {\n  border: 1px solid #e0e0e0;\n  border-radius: 8px;\n  padding: 20px;\n  background-color: #fafafa;\n}\n\n.form-section h3 {\n  margin: 0 0 16px 0;\n  color: #333;\n  font-size: 18px;\n  font-weight: 500;\n  display: flex;\n  align-items: center;\n  gap: 8px;\n}\n\n.form-section h3::before {\n  content: '';\n  width: 4px;\n  height: 20px;\n  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);\n  border-radius: 2px;\n}\n\n.form-row {\n  display: flex;\n  gap: 16px;\n  margin-bottom: 16px;\n}\n\n.form-row:last-child {\n  margin-bottom: 0;\n}\n\n.form-row.two-columns {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  gap: 16px;\n}\n\n.form-row.three-columns {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  gap: 16px;\n}\n\n.full-width {\n  width: 100%;\n}\n\n.form-row mat-form-field {\n  flex: 1;\n}\n\n/* Material Form Field Customization */\n\nmat-form-field {\n  font-size: 14px;\n}\n\nmat-form-field mat-label {\n  color: #666;\n}\n\nmat-form-field.mat-focused mat-label {\n  color: #1976d2;\n}\n\nmat-form-field .mat-form-field-outline-thick {\n  color: #1976d2;\n}\n\nmat-form-field mat-error {\n  font-size: 12px;\n  color: #f44336;\n}\n\n/* Dialog Actions */\n\nmat-dialog-actions {\n  padding: 16px 24px;\n  border-top: 1px solid #e0e0e0;\n  margin: 0 -24px -24px -24px;\n  background-color: #fafafa;\n}\n\nmat-dialog-actions button {\n  margin-left: 8px;\n}\n\n/* Dialog Title */\n\nh2[mat-dialog-title] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  margin: 0 0 20px 0;\n  color: #333;\n  font-size: 24px;\n  font-weight: 400;\n}\n\nh2[mat-dialog-title] mat-icon {\n  color: #1976d2;\n}\n\n/* Dialog Content */\n\nmat-dialog-content {\n  max-height: 70vh;\n  overflow-y: auto;\n  padding: 0 24px;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .employee-dialog {\n    max-width: 100%;\n    margin: 0;\n  }\n\n  .form-row.two-columns,\n  .form-row.three-columns {\n    grid-template-columns: 1fr;\n  }\n\n  .form-section {\n    padding: 16px;\n  }\n\n  h2[mat-dialog-title] {\n    font-size: 20px;\n  }\n}\n\n/* Custom Scrollbar */\n\nmat-dialog-content::-webkit-scrollbar {\n  width: 6px;\n}\n\nmat-dialog-content::-webkit-scrollbar-track {\n  background: #f1f1f1;\n  border-radius: 3px;\n}\n\nmat-dialog-content::-webkit-scrollbar-thumb {\n  background: #c1c1c1;\n  border-radius: 3px;\n}\n\nmat-dialog-content::-webkit-scrollbar-thumb:hover {\n  background: #a8a8a8;\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9lbXBsb3llZXMvZW1wbG95ZWUtZGlhbG9nL2VtcGxveWVlLWRpYWxvZy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsZ0JBQWdCO0VBQ2hCLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGFBQWE7RUFDYixzQkFBc0I7RUFDdEIsU0FBUztBQUNYOztBQUVBO0VBQ0UseUJBQXlCO0VBQ3pCLGtCQUFrQjtFQUNsQixhQUFhO0VBQ2IseUJBQXlCO0FBQzNCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLFdBQVc7RUFDWCxlQUFlO0VBQ2YsZ0JBQWdCO0VBQ2hCLGFBQWE7RUFDYixtQkFBbUI7RUFDbkIsUUFBUTtBQUNWOztBQUVBO0VBQ0UsV0FBVztFQUNYLFVBQVU7RUFDVixZQUFZO0VBQ1osNkRBQTZEO0VBQzdELGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLGFBQWE7RUFDYixTQUFTO0VBQ1QsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsYUFBYTtFQUNiLDhCQUE4QjtFQUM5QixTQUFTO0FBQ1g7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isa0NBQWtDO0VBQ2xDLFNBQVM7QUFDWDs7QUFFQTtFQUNFLFdBQVc7QUFDYjs7QUFFQTtFQUNFLE9BQU87QUFDVDs7QUFFQSxzQ0FBc0M7O0FBQ3RDO0VBQ0UsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGNBQWM7QUFDaEI7O0FBRUE7RUFDRSxjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsZUFBZTtFQUNmLGNBQWM7QUFDaEI7O0FBRUEsbUJBQW1COztBQUNuQjtFQUNFLGtCQUFrQjtFQUNsQiw2QkFBNkI7RUFDN0IsMkJBQTJCO0VBQzNCLHlCQUF5QjtBQUMzQjs7QUFFQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQSxpQkFBaUI7O0FBQ2pCO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixTQUFTO0VBQ1Qsa0JBQWtCO0VBQ2xCLFdBQVc7RUFDWCxlQUFlO0VBQ2YsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsY0FBYztBQUNoQjs7QUFFQSxtQkFBbUI7O0FBQ25CO0VBQ0UsZ0JBQWdCO0VBQ2hCLGdCQUFnQjtFQUNoQixlQUFlO0FBQ2pCOztBQUVBLHNCQUFzQjs7QUFDdEI7RUFDRTtJQUNFLGVBQWU7SUFDZixTQUFTO0VBQ1g7O0VBRUE7O0lBRUUsMEJBQTBCO0VBQzVCOztFQUVBO0lBQ0UsYUFBYTtFQUNmOztFQUVBO0lBQ0UsZUFBZTtFQUNqQjtBQUNGOztBQUVBLHFCQUFxQjs7QUFDckI7RUFDRSxVQUFVO0FBQ1o7O0FBRUE7RUFDRSxtQkFBbUI7RUFDbkIsa0JBQWtCO0FBQ3BCOztBQUVBO0VBQ0UsbUJBQW1CO0VBQ25CLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLG1CQUFtQjtBQUNyQiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvZW1wbG95ZWVzL2VtcGxveWVlLWRpYWxvZy9lbXBsb3llZS1kaWFsb2cuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5lbXBsb3llZS1kaWFsb2cge1xuICBtYXgtd2lkdGg6IDcwMHB4O1xuICB3aWR0aDogMTAwJTtcbn1cblxuLmVtcGxveWVlLWZvcm0ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDI0cHg7XG59XG5cbi5mb3JtLXNlY3Rpb24ge1xuICBib3JkZXI6IDFweCBzb2xpZCAjZTBlMGUwO1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIHBhZGRpbmc6IDIwcHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmYWZhZmE7XG59XG5cbi5mb3JtLXNlY3Rpb24gaDMge1xuICBtYXJnaW46IDAgMCAxNnB4IDA7XG4gIGNvbG9yOiAjMzMzO1xuICBmb250LXNpemU6IDE4cHg7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIGdhcDogOHB4O1xufVxuXG4uZm9ybS1zZWN0aW9uIGgzOjpiZWZvcmUge1xuICBjb250ZW50OiAnJztcbiAgd2lkdGg6IDRweDtcbiAgaGVpZ2h0OiAyMHB4O1xuICBiYWNrZ3JvdW5kOiBsaW5lYXItZ3JhZGllbnQoMTM1ZGVnLCAjNjY3ZWVhIDAlLCAjNzY0YmEyIDEwMCUpO1xuICBib3JkZXItcmFkaXVzOiAycHg7XG59XG5cbi5mb3JtLXJvdyB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogMTZweDtcbiAgbWFyZ2luLWJvdHRvbTogMTZweDtcbn1cblxuLmZvcm0tcm93Omxhc3QtY2hpbGQge1xuICBtYXJnaW4tYm90dG9tOiAwO1xufVxuXG4uZm9ybS1yb3cudHdvLWNvbHVtbnMge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciAxZnI7XG4gIGdhcDogMTZweDtcbn1cblxuLmZvcm0tcm93LnRocmVlLWNvbHVtbnMge1xuICBkaXNwbGF5OiBncmlkO1xuICBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmciAxZnIgMWZyO1xuICBnYXA6IDE2cHg7XG59XG5cbi5mdWxsLXdpZHRoIHtcbiAgd2lkdGg6IDEwMCU7XG59XG5cbi5mb3JtLXJvdyBtYXQtZm9ybS1maWVsZCB7XG4gIGZsZXg6IDE7XG59XG5cbi8qIE1hdGVyaWFsIEZvcm0gRmllbGQgQ3VzdG9taXphdGlvbiAqL1xubWF0LWZvcm0tZmllbGQge1xuICBmb250LXNpemU6IDE0cHg7XG59XG5cbm1hdC1mb3JtLWZpZWxkIG1hdC1sYWJlbCB7XG4gIGNvbG9yOiAjNjY2O1xufVxuXG5tYXQtZm9ybS1maWVsZC5tYXQtZm9jdXNlZCBtYXQtbGFiZWwge1xuICBjb2xvcjogIzE5NzZkMjtcbn1cblxubWF0LWZvcm0tZmllbGQgLm1hdC1mb3JtLWZpZWxkLW91dGxpbmUtdGhpY2sge1xuICBjb2xvcjogIzE5NzZkMjtcbn1cblxubWF0LWZvcm0tZmllbGQgbWF0LWVycm9yIHtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBjb2xvcjogI2Y0NDMzNjtcbn1cblxuLyogRGlhbG9nIEFjdGlvbnMgKi9cbm1hdC1kaWFsb2ctYWN0aW9ucyB7XG4gIHBhZGRpbmc6IDE2cHggMjRweDtcbiAgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNlMGUwZTA7XG4gIG1hcmdpbjogMCAtMjRweCAtMjRweCAtMjRweDtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZhZmFmYTtcbn1cblxubWF0LWRpYWxvZy1hY3Rpb25zIGJ1dHRvbiB7XG4gIG1hcmdpbi1sZWZ0OiA4cHg7XG59XG5cbi8qIERpYWxvZyBUaXRsZSAqL1xuaDJbbWF0LWRpYWxvZy10aXRsZV0ge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDEycHg7XG4gIG1hcmdpbjogMCAwIDIwcHggMDtcbiAgY29sb3I6ICMzMzM7XG4gIGZvbnQtc2l6ZTogMjRweDtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbn1cblxuaDJbbWF0LWRpYWxvZy10aXRsZV0gbWF0LWljb24ge1xuICBjb2xvcjogIzE5NzZkMjtcbn1cblxuLyogRGlhbG9nIENvbnRlbnQgKi9cbm1hdC1kaWFsb2ctY29udGVudCB7XG4gIG1heC1oZWlnaHQ6IDcwdmg7XG4gIG92ZXJmbG93LXk6IGF1dG87XG4gIHBhZGRpbmc6IDAgMjRweDtcbn1cblxuLyogUmVzcG9uc2l2ZSBEZXNpZ24gKi9cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuZW1wbG95ZWUtZGlhbG9nIHtcbiAgICBtYXgtd2lkdGg6IDEwMCU7XG4gICAgbWFyZ2luOiAwO1xuICB9XG5cbiAgLmZvcm0tcm93LnR3by1jb2x1bW5zLFxuICAuZm9ybS1yb3cudGhyZWUtY29sdW1ucyB7XG4gICAgZ3JpZC10ZW1wbGF0ZS1jb2x1bW5zOiAxZnI7XG4gIH1cblxuICAuZm9ybS1zZWN0aW9uIHtcbiAgICBwYWRkaW5nOiAxNnB4O1xuICB9XG5cbiAgaDJbbWF0LWRpYWxvZy10aXRsZV0ge1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgfVxufVxuXG4vKiBDdXN0b20gU2Nyb2xsYmFyICovXG5tYXQtZGlhbG9nLWNvbnRlbnQ6Oi13ZWJraXQtc2Nyb2xsYmFyIHtcbiAgd2lkdGg6IDZweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10cmFjayB7XG4gIGJhY2tncm91bmQ6ICNmMWYxZjE7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10aHVtYiB7XG4gIGJhY2tncm91bmQ6ICNjMWMxYzE7XG4gIGJvcmRlci1yYWRpdXM6IDNweDtcbn1cblxubWF0LWRpYWxvZy1jb250ZW50Ojotd2Via2l0LXNjcm9sbGJhci10aHVtYjpob3ZlciB7XG4gIGJhY2tncm91bmQ6ICNhOGE4YTg7XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/components/employees/employee-dialog/employee-dialog.component.ts":
/*!***********************************************************************************!*\
  !*** ./src/app/components/employees/employee-dialog/employee-dialog.component.ts ***!
  \***********************************************************************************/
/*! exports provided: EmployeeDialogComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmployeeDialogComponent", function() { return EmployeeDialogComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ "./node_modules/@angular/forms/fesm5/forms.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");




var EmployeeDialogComponent = /** @class */ (function () {
    function EmployeeDialogComponent(fb, dialogRef, data) {
        this.fb = fb;
        this.dialogRef = dialogRef;
        this.data = data;
        this.companies = [];
        this.departments = [];
        this.filteredDepartments = [];
        this.isEdit = data.isEdit;
        this.companies = data.companies;
        this.departments = data.departments;
        this.employeeForm = this.createForm();
    }
    EmployeeDialogComponent.prototype.ngOnInit = function () {
        if (this.isEdit && this.data.employee) {
            this.employeeForm.patchValue(this.data.employee);
            this.onCompanyChange(this.data.employee.companyId);
        }
    };
    EmployeeDialogComponent.prototype.createForm = function () {
        return this.fb.group({
            firstName: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].minLength(2)]],
            lastName: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].minLength(2)]],
            email: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required, _angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].email]],
            phone: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            position: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            companyId: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            departmentId: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            status: ['active', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            hireDate: [new Date(), [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
            managerId: [''],
            address: this.fb.group({
                street: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                city: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                state: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                zipCode: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                country: ['USA', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]]
            }),
            emergencyContact: this.fb.group({
                name: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                relationship: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]],
                phone: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_2__["Validators"].required]]
            })
        });
    };
    EmployeeDialogComponent.prototype.onCompanyChange = function (companyId) {
        this.filteredDepartments = this.departments.filter(function (dept) { return dept.companyId === companyId; });
        if (this.filteredDepartments.length > 0 && !this.isEdit) {
            this.employeeForm.patchValue({ departmentId: '' });
        }
    };
    EmployeeDialogComponent.prototype.onSubmit = function () {
        if (this.employeeForm.valid) {
            var formValue = this.employeeForm.value;
            this.dialogRef.close(formValue);
        }
        else {
            this.markFormGroupTouched();
        }
    };
    EmployeeDialogComponent.prototype.onCancel = function () {
        this.dialogRef.close();
    };
    EmployeeDialogComponent.prototype.markFormGroupTouched = function () {
        var _this = this;
        Object.keys(this.employeeForm.controls).forEach(function (key) {
            var control = _this.employeeForm.get(key);
            if (control) {
                control.markAsTouched();
                if (control instanceof _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormGroup"]) {
                    Object.keys(control.controls).forEach(function (nestedKey) {
                        var nestedControl = control.get(nestedKey);
                        if (nestedControl) {
                            nestedControl.markAsTouched();
                        }
                    });
                }
            }
        });
    };
    EmployeeDialogComponent.prototype.getErrorMessage = function (fieldName) {
        var control = this.employeeForm.get(fieldName);
        if (control && control.hasError('required')) {
            return fieldName.charAt(0).toUpperCase() + fieldName.slice(1) + " is required";
        }
        if (control && control.hasError('email')) {
            return 'Please enter a valid email address';
        }
        if (control && control.hasError('minlength')) {
            return fieldName.charAt(0).toUpperCase() + fieldName.slice(1) + " must be at least " + (control.errors && control.errors['minlength'] ? control.errors['minlength'].requiredLength : 0) + " characters";
        }
        return '';
    };
    EmployeeDialogComponent.prototype.getNestedErrorMessage = function (parentField, childField) {
        var control = this.employeeForm.get(parentField + "." + childField);
        if (control && control.hasError('required')) {
            return childField.charAt(0).toUpperCase() + childField.slice(1) + " is required";
        }
        return '';
    };
    EmployeeDialogComponent.ctorParameters = function () { return [
        { type: _angular_forms__WEBPACK_IMPORTED_MODULE_2__["FormBuilder"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MatDialogRef"] },
        { type: undefined, decorators: [{ type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"], args: [_angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MAT_DIALOG_DATA"],] }] }
    ]; };
    EmployeeDialogComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-employee-dialog',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./employee-dialog.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/employees/employee-dialog/employee-dialog.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./employee-dialog.component.css */ "./src/app/components/employees/employee-dialog/employee-dialog.component.css")).default]
        }),
        tslib__WEBPACK_IMPORTED_MODULE_0__["__param"](2, Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Inject"])(_angular_material_dialog__WEBPACK_IMPORTED_MODULE_3__["MAT_DIALOG_DATA"]))
    ], EmployeeDialogComponent);
    return EmployeeDialogComponent;
}());



/***/ }),

/***/ "./src/app/components/employees/employees.component.css":
/*!**************************************************************!*\
  !*** ./src/app/components/employees/employees.component.css ***!
  \**************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".employees-container {\n  max-width: 1400px;\n  margin: 0 auto;\n  padding: 20px;\n}\n\n.page-header {\n  margin-bottom: 24px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.header-info h1 {\n  display: flex;\n  align-items: center;\n  margin: 0 0 8px 0;\n  font-size: 28px;\n  font-weight: 400;\n  color: #333;\n}\n\n.header-icon {\n  margin-right: 12px;\n  color: #1976d2;\n}\n\n.header-info p {\n  margin: 0;\n  color: #666;\n  font-size: 16px;\n}\n\n.add-button {\n  border-radius: 8px;\n  font-weight: 500;\n}\n\n.search-card {\n  margin-bottom: 24px;\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.search-container {\n  display: flex;\n  align-items: center;\n  gap: 20px;\n  flex-wrap: wrap;\n}\n\n.search-field {\n  flex: 1;\n  min-width: 300px;\n}\n\n.filter-field {\n  min-width: 150px;\n}\n\n.search-info {\n  display: flex;\n  align-items: center;\n}\n\n.table-card {\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.table-container {\n  overflow-x: auto;\n}\n\n.employees-table {\n  width: 100%;\n  min-width: 1000px;\n}\n\n.employee-cell {\n  display: flex;\n  flex-direction: column;\n  gap: 4px;\n}\n\n.employee-name {\n  font-weight: 500;\n  color: #333;\n}\n\n.employee-contact {\n  display: flex;\n  align-items: center;\n  gap: 4px;\n  font-size: 12px;\n  color: #666;\n}\n\n.department-cell,\n.company-cell,\n.date-cell {\n  display: flex;\n  align-items: center;\n  gap: 8px;\n  color: #666;\n}\n\n.small-icon {\n  font-size: 16px;\n  width: 16px;\n  height: 16px;\n}\n\n.status-active {\n  background-color: #4caf50 !important;\n  color: white !important;\n}\n\n.status-inactive {\n  background-color: #ff9800 !important;\n  color: white !important;\n}\n\n.status-terminated {\n  background-color: #f44336 !important;\n  color: white !important;\n}\n\n.actions-cell {\n  display: flex;\n  gap: 8px;\n}\n\n.table-row:hover {\n  background-color: #f5f5f5;\n}\n\n.table-paginator {\n  border-top: 1px solid #e0e0e0;\n}\n\n.loading-container {\n  display: flex;\n  flex-direction: column;\n  align-items: center;\n  justify-content: center;\n  padding: 60px 20px;\n  color: #666;\n}\n\n.loading-container p {\n  margin-top: 16px;\n  font-size: 14px;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .employees-container {\n    padding: 16px;\n  }\n\n  .header-content {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .search-container {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .search-field,\n  .filter-field {\n    min-width: auto;\n  }\n\n  .employees-table {\n    min-width: 800px;\n  }\n\n  .actions-cell {\n    flex-direction: column;\n  }\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9lbXBsb3llZXMvZW1wbG95ZWVzLmNvbXBvbmVudC5jc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDRSxpQkFBaUI7RUFDakIsY0FBYztFQUNkLGFBQWE7QUFDZjs7QUFFQTtFQUNFLG1CQUFtQjtBQUNyQjs7QUFFQTtFQUNFLGFBQWE7RUFDYiw4QkFBOEI7RUFDOUIsbUJBQW1CO0VBQ25CLGVBQWU7RUFDZixTQUFTO0FBQ1g7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLGlCQUFpQjtFQUNqQixlQUFlO0VBQ2YsZ0JBQWdCO0VBQ2hCLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixjQUFjO0FBQ2hCOztBQUVBO0VBQ0UsU0FBUztFQUNULFdBQVc7RUFDWCxlQUFlO0FBQ2pCOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLG1CQUFtQjtFQUNuQixtQkFBbUI7RUFDbkIscUNBQXFDO0FBQ3ZDOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixTQUFTO0VBQ1QsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLE9BQU87RUFDUCxnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsbUJBQW1CO0VBQ25CLHFDQUFxQztBQUN2Qzs7QUFFQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLFdBQVc7RUFDWCxpQkFBaUI7QUFDbkI7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isc0JBQXNCO0VBQ3RCLFFBQVE7QUFDVjs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLFFBQVE7RUFDUixlQUFlO0VBQ2YsV0FBVztBQUNiOztBQUVBOzs7RUFHRSxhQUFhO0VBQ2IsbUJBQW1CO0VBQ25CLFFBQVE7RUFDUixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxlQUFlO0VBQ2YsV0FBVztFQUNYLFlBQVk7QUFDZDs7QUFFQTtFQUNFLG9DQUFvQztFQUNwQyx1QkFBdUI7QUFDekI7O0FBRUE7RUFDRSxvQ0FBb0M7RUFDcEMsdUJBQXVCO0FBQ3pCOztBQUVBO0VBQ0Usb0NBQW9DO0VBQ3BDLHVCQUF1QjtBQUN6Qjs7QUFFQTtFQUNFLGFBQWE7RUFDYixRQUFRO0FBQ1Y7O0FBRUE7RUFDRSx5QkFBeUI7QUFDM0I7O0FBRUE7RUFDRSw2QkFBNkI7QUFDL0I7O0FBRUE7RUFDRSxhQUFhO0VBQ2Isc0JBQXNCO0VBQ3RCLG1CQUFtQjtFQUNuQix1QkFBdUI7RUFDdkIsa0JBQWtCO0VBQ2xCLFdBQVc7QUFDYjs7QUFFQTtFQUNFLGdCQUFnQjtFQUNoQixlQUFlO0FBQ2pCOztBQUVBLHNCQUFzQjs7QUFDdEI7RUFDRTtJQUNFLGFBQWE7RUFDZjs7RUFFQTtJQUNFLHNCQUFzQjtJQUN0QixvQkFBb0I7RUFDdEI7O0VBRUE7SUFDRSxzQkFBc0I7SUFDdEIsb0JBQW9CO0VBQ3RCOztFQUVBOztJQUVFLGVBQWU7RUFDakI7O0VBRUE7SUFDRSxnQkFBZ0I7RUFDbEI7O0VBRUE7SUFDRSxzQkFBc0I7RUFDeEI7QUFDRiIsImZpbGUiOiJzcmMvYXBwL2NvbXBvbmVudHMvZW1wbG95ZWVzL2VtcGxveWVlcy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLmVtcGxveWVlcy1jb250YWluZXIge1xuICBtYXgtd2lkdGg6IDE0MDBweDtcbiAgbWFyZ2luOiAwIGF1dG87XG4gIHBhZGRpbmc6IDIwcHg7XG59XG5cbi5wYWdlLWhlYWRlciB7XG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XG59XG5cbi5oZWFkZXItY29udGVudCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGp1c3RpZnktY29udGVudDogc3BhY2UtYmV0d2VlbjtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZmxleC13cmFwOiB3cmFwO1xuICBnYXA6IDE2cHg7XG59XG5cbi5oZWFkZXItaW5mbyBoMSB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGFsaWduLWl0ZW1zOiBjZW50ZXI7XG4gIG1hcmdpbjogMCAwIDhweCAwO1xuICBmb250LXNpemU6IDI4cHg7XG4gIGZvbnQtd2VpZ2h0OiA0MDA7XG4gIGNvbG9yOiAjMzMzO1xufVxuXG4uaGVhZGVyLWljb24ge1xuICBtYXJnaW4tcmlnaHQ6IDEycHg7XG4gIGNvbG9yOiAjMTk3NmQyO1xufVxuXG4uaGVhZGVyLWluZm8gcCB7XG4gIG1hcmdpbjogMDtcbiAgY29sb3I6ICM2NjY7XG4gIGZvbnQtc2l6ZTogMTZweDtcbn1cblxuLmFkZC1idXR0b24ge1xuICBib3JkZXItcmFkaXVzOiA4cHg7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG59XG5cbi5zZWFyY2gtY2FyZCB7XG4gIG1hcmdpbi1ib3R0b206IDI0cHg7XG4gIGJvcmRlci1yYWRpdXM6IDEycHg7XG4gIGJveC1zaGFkb3c6IDAgMnB4IDhweCByZ2JhKDAsMCwwLDAuMSk7XG59XG5cbi5zZWFyY2gtY29udGFpbmVyIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiAyMHB4O1xuICBmbGV4LXdyYXA6IHdyYXA7XG59XG5cbi5zZWFyY2gtZmllbGQge1xuICBmbGV4OiAxO1xuICBtaW4td2lkdGg6IDMwMHB4O1xufVxuXG4uZmlsdGVyLWZpZWxkIHtcbiAgbWluLXdpZHRoOiAxNTBweDtcbn1cblxuLnNlYXJjaC1pbmZvIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbn1cblxuLnRhYmxlLWNhcmQge1xuICBib3JkZXItcmFkaXVzOiAxMnB4O1xuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgwLDAsMCwwLjEpO1xufVxuXG4udGFibGUtY29udGFpbmVyIHtcbiAgb3ZlcmZsb3cteDogYXV0bztcbn1cblxuLmVtcGxveWVlcy10YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBtaW4td2lkdGg6IDEwMDBweDtcbn1cblxuLmVtcGxveWVlLWNlbGwge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBnYXA6IDRweDtcbn1cblxuLmVtcGxveWVlLW5hbWUge1xuICBmb250LXdlaWdodDogNTAwO1xuICBjb2xvcjogIzMzMztcbn1cblxuLmVtcGxveWVlLWNvbnRhY3Qge1xuICBkaXNwbGF5OiBmbGV4O1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBnYXA6IDRweDtcbiAgZm9udC1zaXplOiAxMnB4O1xuICBjb2xvcjogIzY2Njtcbn1cblxuLmRlcGFydG1lbnQtY2VsbCxcbi5jb21wYW55LWNlbGwsXG4uZGF0ZS1jZWxsIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgZ2FwOiA4cHg7XG4gIGNvbG9yOiAjNjY2O1xufVxuXG4uc21hbGwtaWNvbiB7XG4gIGZvbnQtc2l6ZTogMTZweDtcbiAgd2lkdGg6IDE2cHg7XG4gIGhlaWdodDogMTZweDtcbn1cblxuLnN0YXR1cy1hY3RpdmUge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjNGNhZjUwICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xufVxuXG4uc3RhdHVzLWluYWN0aXZlIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2ZmOTgwMCAhaW1wb3J0YW50O1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbn1cblxuLnN0YXR1cy10ZXJtaW5hdGVkIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y0NDMzNiAhaW1wb3J0YW50O1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbn1cblxuLmFjdGlvbnMtY2VsbCB7XG4gIGRpc3BsYXk6IGZsZXg7XG4gIGdhcDogOHB4O1xufVxuXG4udGFibGUtcm93OmhvdmVyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI2Y1ZjVmNTtcbn1cblxuLnRhYmxlLXBhZ2luYXRvciB7XG4gIGJvcmRlci10b3A6IDFweCBzb2xpZCAjZTBlMGUwO1xufVxuXG4ubG9hZGluZy1jb250YWluZXIge1xuICBkaXNwbGF5OiBmbGV4O1xuICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBqdXN0aWZ5LWNvbnRlbnQ6IGNlbnRlcjtcbiAgcGFkZGluZzogNjBweCAyMHB4O1xuICBjb2xvcjogIzY2Njtcbn1cblxuLmxvYWRpbmctY29udGFpbmVyIHAge1xuICBtYXJnaW4tdG9wOiAxNnB4O1xuICBmb250LXNpemU6IDE0cHg7XG59XG5cbi8qIFJlc3BvbnNpdmUgRGVzaWduICovXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcbiAgLmVtcGxveWVlcy1jb250YWluZXIge1xuICAgIHBhZGRpbmc6IDE2cHg7XG4gIH1cblxuICAuaGVhZGVyLWNvbnRlbnQge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIH1cblxuICAuc2VhcmNoLWNvbnRhaW5lciB7XG4gICAgZmxleC1kaXJlY3Rpb246IGNvbHVtbjtcbiAgICBhbGlnbi1pdGVtczogc3RyZXRjaDtcbiAgfVxuXG4gIC5zZWFyY2gtZmllbGQsXG4gIC5maWx0ZXItZmllbGQge1xuICAgIG1pbi13aWR0aDogYXV0bztcbiAgfVxuXG4gIC5lbXBsb3llZXMtdGFibGUge1xuICAgIG1pbi13aWR0aDogODAwcHg7XG4gIH1cblxuICAuYWN0aW9ucy1jZWxsIHtcbiAgICBmbGV4LWRpcmVjdGlvbjogY29sdW1uO1xuICB9XG59XG4iXX0= */");

/***/ }),

/***/ "./src/app/components/employees/employees.component.ts":
/*!*************************************************************!*\
  !*** ./src/app/components/employees/employees.component.ts ***!
  \*************************************************************/
/*! exports provided: EmployeesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "EmployeesComponent", function() { return EmployeesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_material_table__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/material/table */ "./node_modules/@angular/material/esm5/table.es5.js");
/* harmony import */ var _angular_material_paginator__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/material/paginator */ "./node_modules/@angular/material/esm5/paginator.es5.js");
/* harmony import */ var _angular_material_sort__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/material/sort */ "./node_modules/@angular/material/esm5/sort.es5.js");
/* harmony import */ var _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/material/dialog */ "./node_modules/@angular/material/esm5/dialog.es5.js");
/* harmony import */ var _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/material/snack-bar */ "./node_modules/@angular/material/esm5/snack-bar.es5.js");
/* harmony import */ var _services_hr_database_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ../../services/hr-database.service */ "./src/app/services/hr-database.service.ts");
/* harmony import */ var _employee_dialog_employee_dialog_component__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ./employee-dialog/employee-dialog.component */ "./src/app/components/employees/employee-dialog/employee-dialog.component.ts");









var EmployeesComponent = /** @class */ (function () {
    function EmployeesComponent(hrService, dialog, snackBar) {
        this.hrService = hrService;
        this.dialog = dialog;
        this.snackBar = snackBar;
        this.displayedColumns = ['name', 'position', 'department', 'company', 'hireDate', 'status', 'actions'];
        this.dataSource = new _angular_material_table__WEBPACK_IMPORTED_MODULE_2__["MatTableDataSource"]([]);
        this.companies = [];
        this.departments = [];
        this.loading = true;
        this.searchTerm = '';
        this.statusFilter = 'all';
    }
    EmployeesComponent.prototype.ngOnInit = function () {
        this.loadData();
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.setupFilter();
    };
    EmployeesComponent.prototype.setupFilter = function () {
        var _this = this;
        this.dataSource.filterPredicate = function (data, filter) {
            var searchText = filter.toLowerCase();
            var companyName = _this.getCompanyName(data.companyId).toLowerCase();
            var departmentName = _this.getDepartmentName(data.departmentId).toLowerCase();
            var fullName = (data.firstName + " " + data.lastName).toLowerCase();
            var matchesStatus = _this.statusFilter === 'all' || data.status === _this.statusFilter;
            var matchesSearch = fullName.includes(searchText) ||
                data.position.toLowerCase().includes(searchText) ||
                data.email.toLowerCase().includes(searchText) ||
                companyName.includes(searchText) ||
                departmentName.includes(searchText);
            return matchesSearch && matchesStatus;
        };
    };
    EmployeesComponent.prototype.applyFilter = function () {
        this.dataSource.filter = this.searchTerm.trim().toLowerCase() + this.statusFilter;
        if (this.dataSource.paginator) {
            this.dataSource.paginator.firstPage();
        }
    };
    EmployeesComponent.prototype.onStatusFilterChange = function () {
        this.applyFilter();
    };
    EmployeesComponent.prototype.loadData = function () {
        var _this = this;
        this.loading = true;
        this.hrService.getEmployees().subscribe(function (response) {
            if (response.success) {
                _this.dataSource.data = response.data;
            }
        });
        this.hrService.getCompanies().subscribe(function (response) {
            if (response.success) {
                _this.companies = response.data;
            }
        });
        this.hrService.getDepartments().subscribe(function (response) {
            if (response.success) {
                _this.departments = response.data;
            }
            _this.loading = false;
        });
    };
    EmployeesComponent.prototype.getCompanyName = function (companyId) {
        var company = this.companies.find(function (c) { return c.id === companyId; });
        return company ? company.name : 'Unknown Company';
    };
    EmployeesComponent.prototype.getDepartmentName = function (departmentId) {
        var department = this.departments.find(function (d) { return d.id === departmentId; });
        return department ? department.name : 'Unknown Department';
    };
    EmployeesComponent.prototype.getStatusClass = function (status) {
        var statusClasses = {
            'active': 'status-active',
            'inactive': 'status-inactive',
            'terminated': 'status-terminated'
        };
        return statusClasses[status] || 'status-active';
    };
    EmployeesComponent.prototype.openCreateDialog = function () {
        var _this = this;
        var dialogRef = this.dialog.open(_employee_dialog_employee_dialog_component__WEBPACK_IMPORTED_MODULE_8__["EmployeeDialogComponent"], {
            width: '700px',
            data: {
                employee: null,
                isEdit: false,
                companies: this.companies,
                departments: this.departments
            }
        });
        dialogRef.afterClosed().subscribe(function (result) {
            if (result) {
                _this.createEmployee(result);
            }
        });
    };
    EmployeesComponent.prototype.openEditDialog = function (employee) {
        var _this = this;
        var dialogRef = this.dialog.open(_employee_dialog_employee_dialog_component__WEBPACK_IMPORTED_MODULE_8__["EmployeeDialogComponent"], {
            width: '700px',
            data: {
                employee: tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, employee),
                isEdit: true,
                companies: this.companies,
                departments: this.departments
            }
        });
        dialogRef.afterClosed().subscribe(function (result) {
            if (result) {
                _this.updateEmployee(employee.id, result);
            }
        });
    };
    EmployeesComponent.prototype.createEmployee = function (employeeData) {
        var _this = this;
        this.hrService.createEmployee(employeeData).subscribe(function (response) {
            if (response.success) {
                _this.showSnackBar('Employee created successfully', 'success');
                _this.loadData();
            }
            else {
                _this.showSnackBar('Failed to create employee', 'error');
            }
        });
    };
    EmployeesComponent.prototype.updateEmployee = function (id, employeeData) {
        var _this = this;
        this.hrService.updateEmployee(id, employeeData).subscribe(function (response) {
            if (response.success) {
                _this.showSnackBar('Employee updated successfully', 'success');
                _this.loadData();
            }
            else {
                _this.showSnackBar('Failed to update employee', 'error');
            }
        });
    };
    EmployeesComponent.prototype.deleteEmployee = function (employee) {
        var _this = this;
        if (confirm("Are you sure you want to delete " + employee.firstName + " " + employee.lastName + "?")) {
            this.hrService.deleteEmployee(employee.id).subscribe(function (response) {
                if (response.success) {
                    _this.showSnackBar('Employee deleted successfully', 'success');
                    _this.loadData();
                }
                else {
                    _this.showSnackBar('Failed to delete employee', 'error');
                }
            });
        }
    };
    EmployeesComponent.prototype.showSnackBar = function (message, type) {
        this.snackBar.open(message, 'Close', {
            duration: 3000,
            panelClass: type === 'success' ? 'success-snackbar' : 'error-snackbar'
        });
    };
    EmployeesComponent.ctorParameters = function () { return [
        { type: _services_hr_database_service__WEBPACK_IMPORTED_MODULE_7__["HrDatabaseService"] },
        { type: _angular_material_dialog__WEBPACK_IMPORTED_MODULE_5__["MatDialog"] },
        { type: _angular_material_snack_bar__WEBPACK_IMPORTED_MODULE_6__["MatSnackBar"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_paginator__WEBPACK_IMPORTED_MODULE_3__["MatPaginator"], { static: true })
    ], EmployeesComponent.prototype, "paginator", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ViewChild"])(_angular_material_sort__WEBPACK_IMPORTED_MODULE_4__["MatSort"], { static: true })
    ], EmployeesComponent.prototype, "sort", void 0);
    EmployeesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-employees',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./employees.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/employees/employees.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./employees.component.css */ "./src/app/components/employees/employees.component.css")).default]
        })
    ], EmployeesComponent);
    return EmployeesComponent;
}());



/***/ }),

/***/ "./src/app/components/salaries/salaries.component.css":
/*!************************************************************!*\
  !*** ./src/app/components/salaries/salaries.component.css ***!
  \************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".salaries-container {\n  max-width: 1200px;\n  margin: 0 auto;\n  padding: 20px;\n}\n\n.page-header {\n  margin-bottom: 24px;\n}\n\n.header-content {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  flex-wrap: wrap;\n  gap: 16px;\n}\n\n.header-info h1 {\n  display: flex;\n  align-items: center;\n  margin: 0 0 8px 0;\n  font-size: 28px;\n  font-weight: 400;\n  color: #333;\n}\n\n.header-icon {\n  margin-right: 12px;\n  color: #1976d2;\n}\n\n.header-info p {\n  margin: 0;\n  color: #666;\n  font-size: 16px;\n}\n\n.add-button {\n  border-radius: 8px;\n  font-weight: 500;\n}\n\n.placeholder-card {\n  border-radius: 12px;\n  box-shadow: 0 2px 8px rgba(0,0,0,0.1);\n}\n\n.placeholder-content {\n  text-align: center;\n  padding: 60px 20px;\n}\n\n.placeholder-icon {\n  width: 96px;\n  height: 96px;\n  margin: 0 auto 24px;\n  background-color: #f5f5f5;\n  border-radius: 50%;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n}\n\n.placeholder-icon mat-icon {\n  font-size: 48px;\n  width: 48px;\n  height: 48px;\n  color: #999;\n}\n\n.placeholder-content h3 {\n  margin: 0 0 16px 0;\n  color: #333;\n  font-size: 24px;\n  font-weight: 400;\n}\n\n.placeholder-content p {\n  margin: 0 0 24px 0;\n  color: #666;\n  max-width: 500px;\n  margin-left: auto;\n  margin-right: auto;\n  line-height: 1.6;\n}\n\n/* Responsive Design */\n\n@media (max-width: 768px) {\n  .salaries-container {\n    padding: 16px;\n  }\n\n  .header-content {\n    flex-direction: column;\n    align-items: stretch;\n  }\n\n  .placeholder-content {\n    padding: 40px 16px;\n  }\n\n  .placeholder-content h3 {\n    font-size: 20px;\n  }\n\n  .placeholder-icon {\n    width: 80px;\n    height: 80px;\n  }\n\n  .placeholder-icon mat-icon {\n    font-size: 40px;\n    width: 40px;\n    height: 40px;\n  }\n}\n\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9zYWxhcmllcy9zYWxhcmllcy5jb21wb25lbnQuY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQ0UsaUJBQWlCO0VBQ2pCLGNBQWM7RUFDZCxhQUFhO0FBQ2Y7O0FBRUE7RUFDRSxtQkFBbUI7QUFDckI7O0FBRUE7RUFDRSxhQUFhO0VBQ2IsOEJBQThCO0VBQzlCLG1CQUFtQjtFQUNuQixlQUFlO0VBQ2YsU0FBUztBQUNYOztBQUVBO0VBQ0UsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQixpQkFBaUI7RUFDakIsZUFBZTtFQUNmLGdCQUFnQjtFQUNoQixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsY0FBYztBQUNoQjs7QUFFQTtFQUNFLFNBQVM7RUFDVCxXQUFXO0VBQ1gsZUFBZTtBQUNqQjs7QUFFQTtFQUNFLGtCQUFrQjtFQUNsQixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxtQkFBbUI7RUFDbkIscUNBQXFDO0FBQ3ZDOztBQUVBO0VBQ0Usa0JBQWtCO0VBQ2xCLGtCQUFrQjtBQUNwQjs7QUFFQTtFQUNFLFdBQVc7RUFDWCxZQUFZO0VBQ1osbUJBQW1CO0VBQ25CLHlCQUF5QjtFQUN6QixrQkFBa0I7RUFDbEIsYUFBYTtFQUNiLG1CQUFtQjtFQUNuQix1QkFBdUI7QUFDekI7O0FBRUE7RUFDRSxlQUFlO0VBQ2YsV0FBVztFQUNYLFlBQVk7RUFDWixXQUFXO0FBQ2I7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsV0FBVztFQUNYLGVBQWU7RUFDZixnQkFBZ0I7QUFDbEI7O0FBRUE7RUFDRSxrQkFBa0I7RUFDbEIsV0FBVztFQUNYLGdCQUFnQjtFQUNoQixpQkFBaUI7RUFDakIsa0JBQWtCO0VBQ2xCLGdCQUFnQjtBQUNsQjs7QUFFQSxzQkFBc0I7O0FBQ3RCO0VBQ0U7SUFDRSxhQUFhO0VBQ2Y7O0VBRUE7SUFDRSxzQkFBc0I7SUFDdEIsb0JBQW9CO0VBQ3RCOztFQUVBO0lBQ0Usa0JBQWtCO0VBQ3BCOztFQUVBO0lBQ0UsZUFBZTtFQUNqQjs7RUFFQTtJQUNFLFdBQVc7SUFDWCxZQUFZO0VBQ2Q7O0VBRUE7SUFDRSxlQUFlO0lBQ2YsV0FBVztJQUNYLFlBQVk7RUFDZDtBQUNGIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9zYWxhcmllcy9zYWxhcmllcy5jb21wb25lbnQuY3NzIiwic291cmNlc0NvbnRlbnQiOlsiLnNhbGFyaWVzLWNvbnRhaW5lciB7XG4gIG1heC13aWR0aDogMTIwMHB4O1xuICBtYXJnaW46IDAgYXV0bztcbiAgcGFkZGluZzogMjBweDtcbn1cblxuLnBhZ2UtaGVhZGVyIHtcbiAgbWFyZ2luLWJvdHRvbTogMjRweDtcbn1cblxuLmhlYWRlci1jb250ZW50IHtcbiAgZGlzcGxheTogZmxleDtcbiAganVzdGlmeS1jb250ZW50OiBzcGFjZS1iZXR3ZWVuO1xuICBhbGlnbi1pdGVtczogY2VudGVyO1xuICBmbGV4LXdyYXA6IHdyYXA7XG4gIGdhcDogMTZweDtcbn1cblxuLmhlYWRlci1pbmZvIGgxIHtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAgbWFyZ2luOiAwIDAgOHB4IDA7XG4gIGZvbnQtc2l6ZTogMjhweDtcbiAgZm9udC13ZWlnaHQ6IDQwMDtcbiAgY29sb3I6ICMzMzM7XG59XG5cbi5oZWFkZXItaWNvbiB7XG4gIG1hcmdpbi1yaWdodDogMTJweDtcbiAgY29sb3I6ICMxOTc2ZDI7XG59XG5cbi5oZWFkZXItaW5mbyBwIHtcbiAgbWFyZ2luOiAwO1xuICBjb2xvcjogIzY2NjtcbiAgZm9udC1zaXplOiAxNnB4O1xufVxuXG4uYWRkLWJ1dHRvbiB7XG4gIGJvcmRlci1yYWRpdXM6IDhweDtcbiAgZm9udC13ZWlnaHQ6IDUwMDtcbn1cblxuLnBsYWNlaG9sZGVyLWNhcmQge1xuICBib3JkZXItcmFkaXVzOiAxMnB4O1xuICBib3gtc2hhZG93OiAwIDJweCA4cHggcmdiYSgwLDAsMCwwLjEpO1xufVxuXG4ucGxhY2Vob2xkZXItY29udGVudCB7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgcGFkZGluZzogNjBweCAyMHB4O1xufVxuXG4ucGxhY2Vob2xkZXItaWNvbiB7XG4gIHdpZHRoOiA5NnB4O1xuICBoZWlnaHQ6IDk2cHg7XG4gIG1hcmdpbjogMCBhdXRvIDI0cHg7XG4gIGJhY2tncm91bmQtY29sb3I6ICNmNWY1ZjU7XG4gIGJvcmRlci1yYWRpdXM6IDUwJTtcbiAgZGlzcGxheTogZmxleDtcbiAgYWxpZ24taXRlbXM6IGNlbnRlcjtcbiAganVzdGlmeS1jb250ZW50OiBjZW50ZXI7XG59XG5cbi5wbGFjZWhvbGRlci1pY29uIG1hdC1pY29uIHtcbiAgZm9udC1zaXplOiA0OHB4O1xuICB3aWR0aDogNDhweDtcbiAgaGVpZ2h0OiA0OHB4O1xuICBjb2xvcjogIzk5OTtcbn1cblxuLnBsYWNlaG9sZGVyLWNvbnRlbnQgaDMge1xuICBtYXJnaW46IDAgMCAxNnB4IDA7XG4gIGNvbG9yOiAjMzMzO1xuICBmb250LXNpemU6IDI0cHg7XG4gIGZvbnQtd2VpZ2h0OiA0MDA7XG59XG5cbi5wbGFjZWhvbGRlci1jb250ZW50IHAge1xuICBtYXJnaW46IDAgMCAyNHB4IDA7XG4gIGNvbG9yOiAjNjY2O1xuICBtYXgtd2lkdGg6IDUwMHB4O1xuICBtYXJnaW4tbGVmdDogYXV0bztcbiAgbWFyZ2luLXJpZ2h0OiBhdXRvO1xuICBsaW5lLWhlaWdodDogMS42O1xufVxuXG4vKiBSZXNwb25zaXZlIERlc2lnbiAqL1xuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XG4gIC5zYWxhcmllcy1jb250YWluZXIge1xuICAgIHBhZGRpbmc6IDE2cHg7XG4gIH1cblxuICAuaGVhZGVyLWNvbnRlbnQge1xuICAgIGZsZXgtZGlyZWN0aW9uOiBjb2x1bW47XG4gICAgYWxpZ24taXRlbXM6IHN0cmV0Y2g7XG4gIH1cblxuICAucGxhY2Vob2xkZXItY29udGVudCB7XG4gICAgcGFkZGluZzogNDBweCAxNnB4O1xuICB9XG5cbiAgLnBsYWNlaG9sZGVyLWNvbnRlbnQgaDMge1xuICAgIGZvbnQtc2l6ZTogMjBweDtcbiAgfVxuXG4gIC5wbGFjZWhvbGRlci1pY29uIHtcbiAgICB3aWR0aDogODBweDtcbiAgICBoZWlnaHQ6IDgwcHg7XG4gIH1cblxuICAucGxhY2Vob2xkZXItaWNvbiBtYXQtaWNvbiB7XG4gICAgZm9udC1zaXplOiA0MHB4O1xuICAgIHdpZHRoOiA0MHB4O1xuICAgIGhlaWdodDogNDBweDtcbiAgfVxufVxuIl19 */");

/***/ }),

/***/ "./src/app/components/salaries/salaries.component.ts":
/*!***********************************************************!*\
  !*** ./src/app/components/salaries/salaries.component.ts ***!
  \***********************************************************/
/*! exports provided: SalariesComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SalariesComponent", function() { return SalariesComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var SalariesComponent = /** @class */ (function () {
    function SalariesComponent() {
    }
    SalariesComponent.prototype.ngOnInit = function () {
    };
    SalariesComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-salaries',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./salaries.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/salaries/salaries.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./salaries.component.css */ "./src/app/components/salaries/salaries.component.css")).default]
        })
    ], SalariesComponent);
    return SalariesComponent;
}());



/***/ }),

/***/ "./src/app/components/salaries/salary-dialog/salary-dialog.component.css":
/*!*******************************************************************************!*\
  !*** ./src/app/components/salaries/salary-dialog/salary-dialog.component.css ***!
  \*******************************************************************************/
/*! exports provided: default */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony default export */ __webpack_exports__["default"] = (".dialog-container {\r\n  min-width: 400px;\r\n}\r\n\r\n.form-row {\r\n  display: flex;\r\n  gap: 16px;\r\n  margin-bottom: 16px;\r\n}\r\n\r\n.form-field {\r\n  flex: 1;\r\n}\r\n\r\n.full-width {\r\n  width: 100%;\r\n}\r\n\r\n.dialog-actions {\r\n  display: flex;\r\n  justify-content: flex-end;\r\n  gap: 8px;\r\n  margin-top: 24px;\r\n}\r\n\r\n.error-message {\r\n  color: #f44336;\r\n  font-size: 12px;\r\n  margin-top: 4px;\r\n}\r\n\r\n/*# sourceMappingURL=data:application/json;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbInNyYy9hcHAvY29tcG9uZW50cy9zYWxhcmllcy9zYWxhcnktZGlhbG9nL3NhbGFyeS1kaWFsb2cuY29tcG9uZW50LmNzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNFLGdCQUFnQjtBQUNsQjs7QUFFQTtFQUNFLGFBQWE7RUFDYixTQUFTO0VBQ1QsbUJBQW1CO0FBQ3JCOztBQUVBO0VBQ0UsT0FBTztBQUNUOztBQUVBO0VBQ0UsV0FBVztBQUNiOztBQUVBO0VBQ0UsYUFBYTtFQUNiLHlCQUF5QjtFQUN6QixRQUFRO0VBQ1IsZ0JBQWdCO0FBQ2xCOztBQUVBO0VBQ0UsY0FBYztFQUNkLGVBQWU7RUFDZixlQUFlO0FBQ2pCIiwiZmlsZSI6InNyYy9hcHAvY29tcG9uZW50cy9zYWxhcmllcy9zYWxhcnktZGlhbG9nL3NhbGFyeS1kaWFsb2cuY29tcG9uZW50LmNzcyIsInNvdXJjZXNDb250ZW50IjpbIi5kaWFsb2ctY29udGFpbmVyIHtcclxuICBtaW4td2lkdGg6IDQwMHB4O1xyXG59XHJcblxyXG4uZm9ybS1yb3cge1xyXG4gIGRpc3BsYXk6IGZsZXg7XHJcbiAgZ2FwOiAxNnB4O1xyXG4gIG1hcmdpbi1ib3R0b206IDE2cHg7XHJcbn1cclxuXHJcbi5mb3JtLWZpZWxkIHtcclxuICBmbGV4OiAxO1xyXG59XHJcblxyXG4uZnVsbC13aWR0aCB7XHJcbiAgd2lkdGg6IDEwMCU7XHJcbn1cclxuXHJcbi5kaWFsb2ctYWN0aW9ucyB7XHJcbiAgZGlzcGxheTogZmxleDtcclxuICBqdXN0aWZ5LWNvbnRlbnQ6IGZsZXgtZW5kO1xyXG4gIGdhcDogOHB4O1xyXG4gIG1hcmdpbi10b3A6IDI0cHg7XHJcbn1cclxuXHJcbi5lcnJvci1tZXNzYWdlIHtcclxuICBjb2xvcjogI2Y0NDMzNjtcclxuICBmb250LXNpemU6IDEycHg7XHJcbiAgbWFyZ2luLXRvcDogNHB4O1xyXG59XHJcbiJdfQ== */");

/***/ }),

/***/ "./src/app/components/salaries/salary-dialog/salary-dialog.component.ts":
/*!******************************************************************************!*\
  !*** ./src/app/components/salaries/salary-dialog/salary-dialog.component.ts ***!
  \******************************************************************************/
/*! exports provided: SalaryDialogComponent */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "SalaryDialogComponent", function() { return SalaryDialogComponent; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var SalaryDialogComponent = /** @class */ (function () {
    function SalaryDialogComponent() {
    }
    SalaryDialogComponent.prototype.ngOnInit = function () {
    };
    SalaryDialogComponent = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Component"])({
            selector: 'app-salary-dialog',
            template: tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! raw-loader!./salary-dialog.component.html */ "./node_modules/raw-loader/dist/cjs.js!./src/app/components/salaries/salary-dialog/salary-dialog.component.html")).default,
            styles: [tslib__WEBPACK_IMPORTED_MODULE_0__["__importDefault"](__webpack_require__(/*! ./salary-dialog.component.css */ "./src/app/components/salaries/salary-dialog/salary-dialog.component.css")).default]
        })
    ], SalaryDialogComponent);
    return SalaryDialogComponent;
}());



/***/ }),

/***/ "./src/app/directives/highlight.directive.ts":
/*!***************************************************!*\
  !*** ./src/app/directives/highlight.directive.ts ***!
  \***************************************************/
/*! exports provided: HighlightDirective */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HighlightDirective", function() { return HighlightDirective; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var HighlightDirective = /** @class */ (function () {
    function HighlightDirective(el) {
        this.el = el;
        this.highlightColor = '#e3f2fd';
    }
    HighlightDirective.prototype.onMouseEnter = function () {
        this.highlight(this.highlightColor);
    };
    HighlightDirective.prototype.onMouseLeave = function () {
        this.highlight('');
    };
    HighlightDirective.prototype.highlight = function (color) {
        this.el.nativeElement.style.backgroundColor = color;
        if (color) {
            this.el.nativeElement.style.transform = 'scale(1.02)';
            this.el.nativeElement.style.transition = 'all 0.3s ease';
            this.el.nativeElement.style.cursor = 'pointer';
        }
        else {
            this.el.nativeElement.style.transform = 'scale(1)';
        }
    };
    HighlightDirective.ctorParameters = function () { return [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ElementRef"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])()
    ], HighlightDirective.prototype, "highlightColor", void 0);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["HostListener"])('mouseenter')
    ], HighlightDirective.prototype, "onMouseEnter", null);
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["HostListener"])('mouseleave')
    ], HighlightDirective.prototype, "onMouseLeave", null);
    HighlightDirective = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Directive"])({
            selector: '[appHighlight]'
        })
    ], HighlightDirective);
    return HighlightDirective;
}());



/***/ }),

/***/ "./src/app/directives/status-color.directive.ts":
/*!******************************************************!*\
  !*** ./src/app/directives/status-color.directive.ts ***!
  \******************************************************/
/*! exports provided: StatusColorDirective */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "StatusColorDirective", function() { return StatusColorDirective; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");


var StatusColorDirective = /** @class */ (function () {
    function StatusColorDirective(el) {
        this.el = el;
        this.statusColors = {
            'active': '#4caf50',
            'inactive': '#ff9800',
            'terminated': '#f44336',
            'applied': '#2196f3',
            'screening': '#ff9800',
            'interviewing': '#9c27b0',
            'offered': '#4caf50',
            'hired': '#4caf50',
            'rejected': '#f44336'
        };
    }
    StatusColorDirective.prototype.ngOnInit = function () {
        this.applyStatusColor();
    };
    StatusColorDirective.prototype.applyStatusColor = function () {
        var color = this.statusColors[this.status] || '#757575';
        this.el.nativeElement.style.color = color;
        this.el.nativeElement.style.fontWeight = '500';
        this.el.nativeElement.style.textTransform = 'capitalize';
    };
    StatusColorDirective.ctorParameters = function () { return [
        { type: _angular_core__WEBPACK_IMPORTED_MODULE_1__["ElementRef"] }
    ]; };
    tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Input"])('appStatusColor')
    ], StatusColorDirective.prototype, "status", void 0);
    StatusColorDirective = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Directive"])({
            selector: '[appStatusColor]'
        })
    ], StatusColorDirective);
    return StatusColorDirective;
}());



/***/ }),

/***/ "./src/app/services/hr-database.service.ts":
/*!*************************************************!*\
  !*** ./src/app/services/hr-database.service.ts ***!
  \*************************************************/
/*! exports provided: HrDatabaseService */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "HrDatabaseService", function() { return HrDatabaseService; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ "./node_modules/rxjs/_esm5/index.js");
/* harmony import */ var rxjs_operators__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs/operators */ "./node_modules/rxjs/_esm5/operators/index.js");




var HrDatabaseService = /** @class */ (function () {
    function HrDatabaseService() {
        this.companies$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__["BehaviorSubject"]([]);
        this.departments$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__["BehaviorSubject"]([]);
        this.employees$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__["BehaviorSubject"]([]);
        this.candidates$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__["BehaviorSubject"]([]);
        this.salaries$ = new rxjs__WEBPACK_IMPORTED_MODULE_2__["BehaviorSubject"]([]);
        this.initializeData();
    }
    HrDatabaseService.prototype.generateId = function () {
        return Date.now() + "-" + Math.random().toString(36).substring(2, 9);
    };
    HrDatabaseService.prototype.initializeData = function () {
        // Sample Companies
        var company1 = {
            id: this.generateId(),
            name: "TechCorp Solutions",
            industry: "Technology",
            website: "https://techcorp.com",
            email: "info@techcorp.com",
            phone: "+1-555-0123",
            address: {
                street: "123 Tech Street",
                city: "San Francisco",
                state: "CA",
                zipCode: "94102",
                country: "USA"
            },
            foundedYear: 2010,
            employeeCount: 150,
            createdAt: new Date(),
            updatedAt: new Date()
        };
        var company2 = {
            id: this.generateId(),
            name: "Innovation Labs",
            industry: "Research & Development",
            website: "https://innovationlabs.com",
            email: "contact@innovationlabs.com",
            phone: "+1-555-0456",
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
        var departments = [
            {
                id: this.generateId(),
                name: "Engineering",
                description: "Software development and technical operations",
                companyId: company1.id,
                budget: 2500000,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: this.generateId(),
                name: "Human Resources",
                description: "Employee relations and talent management",
                companyId: company1.id,
                budget: 800000,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: this.generateId(),
                name: "Marketing",
                description: "Brand promotion and customer acquisition",
                companyId: company1.id,
                budget: 1200000,
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: this.generateId(),
                name: "Research",
                description: "Product research and development",
                companyId: company2.id,
                budget: 1800000,
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];
        this.departments$.next(departments);
        // Sample Employees
        var employees = [
            {
                id: this.generateId(),
                firstName: "John",
                lastName: "Doe",
                email: "john.doe@techcorp.com",
                phone: "+1-555-1001",
                position: "Senior Software Engineer",
                departmentId: departments[0].id,
                companyId: company1.id,
                hireDate: new Date('2022-01-15'),
                status: 'active',
                address: {
                    street: "789 Elm St",
                    city: "San Francisco",
                    state: "CA",
                    zipCode: "94105",
                    country: "USA"
                },
                emergencyContact: {
                    name: "Jane Doe",
                    relationship: "Spouse",
                    phone: "+1-555-1002"
                },
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: this.generateId(),
                firstName: "Sarah",
                lastName: "Wilson",
                email: "sarah.wilson@techcorp.com",
                phone: "+1-555-1003",
                position: "HR Manager",
                departmentId: departments[1].id,
                companyId: company1.id,
                hireDate: new Date('2021-08-10'),
                status: 'active',
                address: {
                    street: "321 Oak Ave",
                    city: "San Francisco",
                    state: "CA",
                    zipCode: "94108",
                    country: "USA"
                },
                emergencyContact: {
                    name: "Mike Wilson",
                    relationship: "Brother",
                    phone: "+1-555-1004"
                },
                createdAt: new Date(),
                updatedAt: new Date()
            },
            {
                id: this.generateId(),
                firstName: "Alex",
                lastName: "Johnson",
                email: "alex.johnson@innovationlabs.com",
                phone: "+1-555-2001",
                position: "Research Scientist",
                departmentId: departments[3].id,
                companyId: company2.id,
                hireDate: new Date('2023-03-01'),
                status: 'active',
                address: {
                    street: "654 Pine Rd",
                    city: "Austin",
                    state: "TX",
                    zipCode: "73304",
                    country: "USA"
                },
                emergencyContact: {
                    name: "Sam Johnson",
                    relationship: "Parent",
                    phone: "+1-555-2002"
                },
                createdAt: new Date(),
                updatedAt: new Date()
            }
        ];
        this.employees$.next(employees);
        // Sample Candidates
        var candidates = [
            {
                id: this.generateId(),
                firstName: "Emily",
                lastName: "Chen",
                email: "emily.chen@email.com",
                phone: "+1-555-3001",
                skills: ["React", "TypeScript", "Node.js", "AWS"],
                experience: 4,
                education: [{
                        degree: "Bachelor of Computer Science",
                        institution: "UC Berkeley",
                        graduationYear: 2020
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
                phone: "+1-555-3002",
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
        var salaries = [
            {
                id: this.generateId(),
                employeeId: employees[0].id,
                amount: 120000,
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
                amount: 90000,
                currency: "USD",
                frequency: 'yearly',
                effectiveDate: new Date('2021-08-10'),
                bonus: 10000,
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
                amount: 110000,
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
    };
    // Companies CRUD
    HrDatabaseService.prototype.getCompanies = function () {
        return this.companies$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (companies) { return ({
            data: companies,
            message: "Companies retrieved successfully",
            success: true
        }); }));
    };
    HrDatabaseService.prototype.getCompany = function (id) {
        return this.companies$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (companies) {
            var company = companies.find(function (c) { return c.id === id; });
            return {
                data: company || null,
                message: company ? "Company found" : "Company not found",
                success: !!company
            };
        }));
    };
    HrDatabaseService.prototype.createCompany = function (company) {
        var newCompany = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, company, { id: this.generateId(), createdAt: new Date(), updatedAt: new Date() });
        var currentCompanies = this.companies$.value;
        this.companies$.next(tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentCompanies, [newCompany]));
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: newCompany,
            message: "Company created successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.updateCompany = function (id, updates) {
        var currentCompanies = this.companies$.value;
        var index = currentCompanies.findIndex(function (c) { return c.id === id; });
        if (index === -1) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: null,
                message: "Company not found",
                success: false
            });
        }
        var updatedCompany = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, currentCompanies[index], updates, { updatedAt: new Date() });
        var updatedCompanies = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentCompanies);
        updatedCompanies[index] = updatedCompany;
        this.companies$.next(updatedCompanies);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: updatedCompany,
            message: "Company updated successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.deleteCompany = function (id) {
        var currentCompanies = this.companies$.value;
        var filteredCompanies = currentCompanies.filter(function (c) { return c.id !== id; });
        if (filteredCompanies.length === currentCompanies.length) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: false,
                message: "Company not found",
                success: false
            });
        }
        this.companies$.next(filteredCompanies);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: true,
            message: "Company deleted successfully",
            success: true
        });
    };
    // Departments CRUD
    HrDatabaseService.prototype.getDepartments = function () {
        return this.departments$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (departments) { return ({
            data: departments,
            message: "Departments retrieved successfully",
            success: true
        }); }));
    };
    HrDatabaseService.prototype.createDepartment = function (department) {
        var newDepartment = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, department, { id: this.generateId(), createdAt: new Date(), updatedAt: new Date() });
        var currentDepartments = this.departments$.value;
        this.departments$.next(tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentDepartments, [newDepartment]));
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: newDepartment,
            message: "Department created successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.updateDepartment = function (id, updates) {
        var currentDepartments = this.departments$.value;
        var index = currentDepartments.findIndex(function (d) { return d.id === id; });
        if (index === -1) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: null,
                message: "Department not found",
                success: false
            });
        }
        var updatedDepartment = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, currentDepartments[index], updates, { updatedAt: new Date() });
        var updatedDepartments = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentDepartments);
        updatedDepartments[index] = updatedDepartment;
        this.departments$.next(updatedDepartments);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: updatedDepartment,
            message: "Department updated successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.deleteDepartment = function (id) {
        var currentDepartments = this.departments$.value;
        var filteredDepartments = currentDepartments.filter(function (d) { return d.id !== id; });
        if (filteredDepartments.length === currentDepartments.length) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: false,
                message: "Department not found",
                success: false
            });
        }
        this.departments$.next(filteredDepartments);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: true,
            message: "Department deleted successfully",
            success: true
        });
    };
    // Employees CRUD
    HrDatabaseService.prototype.getEmployees = function () {
        return this.employees$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (employees) { return ({
            data: employees,
            message: "Employees retrieved successfully",
            success: true
        }); }));
    };
    HrDatabaseService.prototype.createEmployee = function (employee) {
        var newEmployee = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, employee, { id: this.generateId(), createdAt: new Date(), updatedAt: new Date() });
        var currentEmployees = this.employees$.value;
        this.employees$.next(tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentEmployees, [newEmployee]));
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: newEmployee,
            message: "Employee created successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.updateEmployee = function (id, updates) {
        var currentEmployees = this.employees$.value;
        var index = currentEmployees.findIndex(function (e) { return e.id === id; });
        if (index === -1) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: null,
                message: "Employee not found",
                success: false
            });
        }
        var updatedEmployee = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, currentEmployees[index], updates, { updatedAt: new Date() });
        var updatedEmployees = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentEmployees);
        updatedEmployees[index] = updatedEmployee;
        this.employees$.next(updatedEmployees);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: updatedEmployee,
            message: "Employee updated successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.deleteEmployee = function (id) {
        var currentEmployees = this.employees$.value;
        var filteredEmployees = currentEmployees.filter(function (e) { return e.id !== id; });
        if (filteredEmployees.length === currentEmployees.length) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: false,
                message: "Employee not found",
                success: false
            });
        }
        this.employees$.next(filteredEmployees);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: true,
            message: "Employee deleted successfully",
            success: true
        });
    };
    // Candidates CRUD
    HrDatabaseService.prototype.getCandidates = function () {
        return this.candidates$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (candidates) { return ({
            data: candidates,
            message: "Candidates retrieved successfully",
            success: true
        }); }));
    };
    HrDatabaseService.prototype.createCandidate = function (candidate) {
        var newCandidate = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, candidate, { id: this.generateId(), createdAt: new Date(), updatedAt: new Date() });
        var currentCandidates = this.candidates$.value;
        this.candidates$.next(tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentCandidates, [newCandidate]));
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: newCandidate,
            message: "Candidate created successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.updateCandidate = function (id, updates) {
        var currentCandidates = this.candidates$.value;
        var index = currentCandidates.findIndex(function (c) { return c.id === id; });
        if (index === -1) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: null,
                message: "Candidate not found",
                success: false
            });
        }
        var updatedCandidate = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, currentCandidates[index], updates, { updatedAt: new Date() });
        var updatedCandidates = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentCandidates);
        updatedCandidates[index] = updatedCandidate;
        this.candidates$.next(updatedCandidates);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: updatedCandidate,
            message: "Candidate updated successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.deleteCandidate = function (id) {
        var currentCandidates = this.candidates$.value;
        var filteredCandidates = currentCandidates.filter(function (c) { return c.id !== id; });
        if (filteredCandidates.length === currentCandidates.length) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: false,
                message: "Candidate not found",
                success: false
            });
        }
        this.candidates$.next(filteredCandidates);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: true,
            message: "Candidate deleted successfully",
            success: true
        });
    };
    // Salaries CRUD
    HrDatabaseService.prototype.getSalaries = function () {
        return this.salaries$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (salaries) { return ({
            data: salaries,
            message: "Salaries retrieved successfully",
            success: true
        }); }));
    };
    HrDatabaseService.prototype.createSalary = function (salary) {
        var newSalary = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, salary, { id: this.generateId(), createdAt: new Date(), updatedAt: new Date() });
        var currentSalaries = this.salaries$.value;
        this.salaries$.next(tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentSalaries, [newSalary]));
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: newSalary,
            message: "Salary created successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.updateSalary = function (id, updates) {
        var currentSalaries = this.salaries$.value;
        var index = currentSalaries.findIndex(function (s) { return s.id === id; });
        if (index === -1) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: null,
                message: "Salary not found",
                success: false
            });
        }
        var updatedSalary = tslib__WEBPACK_IMPORTED_MODULE_0__["__assign"]({}, currentSalaries[index], updates, { updatedAt: new Date() });
        var updatedSalaries = tslib__WEBPACK_IMPORTED_MODULE_0__["__spread"](currentSalaries);
        updatedSalaries[index] = updatedSalary;
        this.salaries$.next(updatedSalaries);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: updatedSalary,
            message: "Salary updated successfully",
            success: true
        });
    };
    HrDatabaseService.prototype.deleteSalary = function (id) {
        var currentSalaries = this.salaries$.value;
        var filteredSalaries = currentSalaries.filter(function (s) { return s.id !== id; });
        if (filteredSalaries.length === currentSalaries.length) {
            return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
                data: false,
                message: "Salary not found",
                success: false
            });
        }
        this.salaries$.next(filteredSalaries);
        return Object(rxjs__WEBPACK_IMPORTED_MODULE_2__["of"])({
            data: true,
            message: "Salary deleted successfully",
            success: true
        });
    };
    // Analytics and Statistics
    HrDatabaseService.prototype.getHRStats = function () {
        var _this = this;
        return this.employees$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (employees) {
            var departments = _this.departments$.value;
            var candidates = _this.candidates$.value;
            var companies = _this.companies$.value;
            var salaries = _this.salaries$.value;
            var stats = {
                totalEmployees: employees.length,
                totalDepartments: departments.length,
                totalCandidates: candidates.length,
                totalCompanies: companies.length,
                averageSalary: salaries.reduce(function (sum, salary) { return sum + salary.amount; }, 0) / salaries.length || 0,
                activeApplications: candidates.filter(function (c) {
                    return c.status === 'applied' || c.status === 'screening' || c.status === 'interviewing';
                }).length
            };
            return {
                data: stats,
                message: "HR statistics retrieved successfully",
                success: true
            };
        }));
    };
    // Relationship queries
    HrDatabaseService.prototype.getEmployeesByDepartment = function (departmentId) {
        return this.employees$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (employees) {
            var departmentEmployees = employees.filter(function (e) { return e.departmentId === departmentId; });
            return {
                data: departmentEmployees,
                message: "Employees retrieved successfully",
                success: true
            };
        }));
    };
    HrDatabaseService.prototype.getEmployeesByCompany = function (companyId) {
        return this.employees$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (employees) {
            var companyEmployees = employees.filter(function (e) { return e.companyId === companyId; });
            return {
                data: companyEmployees,
                message: "Employees retrieved successfully",
                success: true
            };
        }));
    };
    HrDatabaseService.prototype.getCandidatesByCompany = function (companyId) {
        return this.candidates$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (candidates) {
            var companyCandidates = candidates.filter(function (c) { return c.companyId === companyId; });
            return {
                data: companyCandidates,
                message: "Candidates retrieved successfully",
                success: true
            };
        }));
    };
    HrDatabaseService.prototype.getSalaryByEmployee = function (employeeId) {
        return this.salaries$.pipe(Object(rxjs_operators__WEBPACK_IMPORTED_MODULE_3__["map"])(function (salaries) {
            var salary = salaries.find(function (s) { return s.employeeId === employeeId; });
            return {
                data: salary || null,
                message: salary ? "Salary found" : "Salary not found",
                success: !!salary
            };
        }));
    };
    HrDatabaseService = tslib__WEBPACK_IMPORTED_MODULE_0__["__decorate"]([
        Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["Injectable"])({
            providedIn: 'root'
        })
    ], HrDatabaseService);
    return HrDatabaseService;
}());



/***/ }),

/***/ "./src/environments/environment.ts":
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/*! exports provided: environment */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "environment", function() { return environment; });
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");

var environment = {
    production: false
};


/***/ }),

/***/ "./src/main.ts":
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/*! no exports provided */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var tslib__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! tslib */ "./node_modules/tslib/tslib.es6.js");
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ "./node_modules/@angular/core/fesm5/core.js");
/* harmony import */ var _angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/platform-browser-dynamic */ "./node_modules/@angular/platform-browser-dynamic/fesm5/platform-browser-dynamic.js");
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app/app.module */ "./src/app/app.module.ts");
/* harmony import */ var _environments_environment__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ./environments/environment */ "./src/environments/environment.ts");





if (_environments_environment__WEBPACK_IMPORTED_MODULE_4__["environment"].production) {
    Object(_angular_core__WEBPACK_IMPORTED_MODULE_1__["enableProdMode"])();
}
Object(_angular_platform_browser_dynamic__WEBPACK_IMPORTED_MODULE_2__["platformBrowserDynamic"])().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_3__["AppModule"])
    .catch(function (err) { return console.log(err); });


/***/ }),

/***/ 0:
/*!***************************!*\
  !*** multi ./src/main.ts ***!
  \***************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

module.exports = __webpack_require__(/*! C:\Users\AWOKE\Downloads\vibe-zone\angular-hr-app\src\main.ts */"./src/main.ts");


/***/ })

},[[0,"runtime","vendor"]]]);
//# sourceMappingURL=main.js.map