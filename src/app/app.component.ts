import { Component, inject } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { WelcomeComponent } from "./welcome/welcome.component";
import { HomeComponent } from "./home/home.component";
import { GalleryComponent } from "./gallery/gallery.component";
import { ServicesComponent } from './services/services.component';
import { CommonModule } from '@angular/common';
import { ReversePipe } from './reverse.pipe';
import { UserService } from './services/user.service';
import { FormsModule } from '@angular/forms';
import { ProductService } from './product.service';
import { ApipractiseComponent } from "./apipractise/apipractise.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink, WelcomeComponent, HomeComponent, GalleryComponent,
    ServicesComponent, ReversePipe, FormsModule, CommonModule, ApipractiseComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
 // constructor( private UserService:UserService){ }
  private userService=inject(UserService);
  private productService=inject(ProductService);
 product:any[]=[];
  ngOnInit(){
    this.productService.getProducts().subscribe((data)=>{
      // console.log(data);
      this.product=data;
    });
    
  }










 //STRING INTERPOLATION
  name:string="Yukta";
  lastname:string="Morey";

  getMessage(){
    return "Welcome to Angular Learning";
  }
  qua:string=""
  Message(){
    if(this.qua==""){
      this.qua="CSharp, Angular, SQL, HTML, CSS";
    }else{
      this.qua="";
    }
    return this.qua;
  }

  // PIPES IN ANGULAR 

  empName="yukta morey";
  empsalary=17000;

  dob:Date=new Date();

  pi=399.1415926535897932384626433832795;

  // DEPENDENCY INJECTION IN ANGULAR
  inputName:string="";
  Name:string="";
  get(){
    this.Name=this.userService.getUserName();
  }
  set(){
    this.userService.setUserName(this.inputName);
    this.Name="";
  }



}
