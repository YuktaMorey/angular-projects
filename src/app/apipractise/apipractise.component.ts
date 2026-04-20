import { Component } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-apipractise',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './apipractise.component.html',
  styleUrl: './apipractise.component.css'
})
export class ApipractiseComponent {

  apiUrl = 'https://gorest.co.in/public/v2/users';
  token = 'b56afb01068335b6d33b669123ed53ed90aeab145ff85719a365dbca1728878e';
  responseData: any;
  private http = inject(HttpClient);
  ngOnInit() {
  }
  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${this.token}`
    });
  }
  getUserDetails() {
    this.http.get(this.apiUrl,{headers:this.getHeaders()}).subscribe(res => {this.responseData = res;
      console.log(this.responseData);
    });
  }
  createUser() {
    this.http.post(this.apiUrl, {
      "name": "Swati Kaniyar",
      "email": 'Swati@reichert-kilback.example',
      "gender": "female",
      "status": "inactive"
    }, { headers: this.getHeaders() }).subscribe(res => {
      this.responseData = res;
      console.log(this.responseData);
    });
  }
  // api url -->  payload --> header --> Subscribe --> response data
  updateUser(id: number) {
      this.http.put(`${this.apiUrl}/${id}`, {
      "name": "Swati Khatri",
      "email": 'Swati@khatri-kilback.example',
      "gender": "female",
      "status": "inactive"
    }, { headers: this.getHeaders() }).subscribe(res => {
      this.responseData = res;
      console.log(this.responseData);
    });
  }
  deleteUser(id: number) {
    this.http.delete(`${this.apiUrl}/${id}`, { headers: this.getHeaders() }).subscribe(res => {
      this.responseData = res;
      console.log(this.responseData);
    });
  }


  getSpecificUser(id: number) {
     this.http.get(`${this.apiUrl}/${id}`, { headers: this.getHeaders() }).subscribe(res => {
      this.responseData = res;
      console.log(this.responseData);
    });
  }

}
