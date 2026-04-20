import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private apiUrl ='https://jsonplaceholder.typicode.com/posts';
  constructor() { }
  private http=inject(HttpClient);
  getProducts():Observable<any> {
    return this.http.get(this.apiUrl);
  }
}
