import { Component, inject } from '@angular/core';
import { UserService } from '../user.service';
import { CommonModule } from '@angular/common';
import { HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-apiprac',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './apiprac.component.html',
  styleUrl: './apiprac.component.css'
})
export class ApipracComponent {
  private userService=inject(UserService);
  token='b56afb01068335b6d33b669123ed53ed90aeab145ff85719a365dbca1728878e';
  responseData:any;
   getHeaders() {
      return new HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.token}`
      });
    }
  ngOnInit(): void {
    this.userService.getUsers().subscribe((data)=>{
      this.responseData = data;
    });
  }

}
