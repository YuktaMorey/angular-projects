import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loginUrl = "https://fakestoreapi.com/auth/login";
  private http = inject(HttpClient);
  // constructor(private http: HttpClient) {} 
  login(username: string, password: string):Observable<any> {
    const payload={
      username:username,
      password:password
    }
    return this.http.post(this.loginUrl,payload);
  }
}
