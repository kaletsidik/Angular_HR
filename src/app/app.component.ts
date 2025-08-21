import { Component, OnInit } from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Router, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
  title = 'HR Management System';
  sidenavOpened = true;
  sidenavMode: 'side' | 'over' = 'side';
  isLoggedIn = false;

  navigationItems = [
    { name: 'Dashboard', route: '/dashboard', icon: 'dashboard' },
    { name: 'Companies', route: '/companies', icon: 'business' },
    { name: 'Departments', route: '/departments', icon: 'corporate_fare' },
    { name: 'Employees', route: '/employees', icon: 'people' },
    { name: 'Candidates', route: '/candidates', icon: 'person_add' },
    { name: 'Salaries', route: '/salaries', icon: 'attach_money' }
  ];

  constructor(
    private breakpointObserver: BreakpointObserver,
    private router: Router,
    private authService: AuthService
  ) {
    this.breakpointObserver.observe([Breakpoints.Handset])
      .subscribe(result => {
        if (result.matches) {
          // Small screen (mobile)
          this.sidenavMode = 'over';
          this.sidenavOpened = false;
        } else {
          // Large screen
          this.sidenavMode = 'side';
          this.sidenavOpened = true;
        }
      });
  }

  ngOnInit(): void {
    // Subscribe to authentication state
    this.authService.isLoggedIn$.subscribe(isLoggedIn => {
      this.isLoggedIn = isLoggedIn;
    });

    // Listen to route changes to handle sidebar visibility
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: NavigationEnd) => {
      if (event.url === '/login') {
        // Hide sidebar on login page
        this.sidenavOpened = false;
      } else if (this.isLoggedIn) {
        // Show sidebar on other pages if logged in
        if (this.sidenavMode === 'side') {
          this.sidenavOpened = true;
        }
      }
    });
  }

  toggleSidenav(): void {
    this.sidenavOpened = !this.sidenavOpened;
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
