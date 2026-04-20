import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
;

@Component({
  selector: 'app-services',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './services.component.html',
  styleUrl: './services.component.css'
})
export class ServicesComponent {
  //DIRECTIVES IN ANGULAR

  // STRUCTURAL DIRECTIVES
  show:boolean=false;
  Toggle(){
    this.show=!this.show;
  }

 
  fruits=["Apple","Banana","Mango","Grapes","Orange","chiku","Pineapple","Watermelon"];


  role="admin"
  changeRole(r:string){
    this.role=r;
  }



  // ATTRIBUTE DIRECTIVES
  hasError:boolean=true;
  isActive:boolean=true;

}
