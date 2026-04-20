import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  token=localStorage.getItem('token');
  private router =inject(Router);
  constructor() {}

  logout(){
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}
