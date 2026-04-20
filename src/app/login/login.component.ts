import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { FormsModule, NgModel } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule,FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  private http=inject(HttpClient);
  private authService=inject(AuthService);
  private cd=inject(ChangeDetectorRef);
  private router=inject(Router);
  username:string="";
  password:string="";
  tokenData:any;
 // apiurl="https://fakestoreapi.com/auth/login";
//   login(){
//     this.http.post(this.apiurl,
//       { "username": this.username,"password": this.password}).subscribe(res=>{
//       this.tokenData = res;
//       if(this.tokenData.token){
//         localStorage.setItem('token',this.tokenData.token);
//         // Similar to cookie
//         this.router.navigate(['/dashboard']);
//       }

//      }
// );}

// STANDARD WAY TO CALL API THROUGH SERVICE 
errorMessage:string="";
login(){
  this.authService.login(this.username,this.password).subscribe(
    {
      next:(res:any)=>{
        if(res?.token){
          localStorage.setItem('token',res.token);
          this.router.navigate(['/dashboard']);
        }
      },
      error:(err)=>{
        this.errorMessage="Invalid username or password";
        this.cd.detectChanges();
      }
    }
  )
}

}
