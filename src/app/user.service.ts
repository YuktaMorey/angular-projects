import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor() { }
  private http = inject(HttpClient);
  private apiUrl='https://gorest.co.in/public/v2/users';
  getUsers():Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
