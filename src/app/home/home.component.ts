import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule, NgIf } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [FormsModule, NgIf,CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  // individual property declaration
  num1:number=0;
  num2:number=0;
  result:number=0
  add(){
    this.result = this.num1 + this.num2;
  }
  sub(){
    this.result = this.num1 - this.num2;
  }
  mul(){
    this.result = this.num1 * this.num2;
  }
  div(){
    this.result = this.num1 / this.num2;
  }


  email:string="hello";

  // Object property declaration
  student={
    name:'',
    gender:'',
    isActive:false,
    course:'',
    skills:[] as string[]
  }
  results :string=""
  onSubmit(form:any){
    // console.log(form.value);
    // console.log(this.student);
    this.results =`${this.student.name} , ${this.student.gender}, ${this.student.isActive} , ${this.student.course} , ${this.student.skills}`
  }

  employee={
    fullname:'',
    email:'',
    mobile:'',
    pass:'',
    confpass:'',
    dob:new Date(),
    technology:'',
    experience:'',
    file:null as File | null
  }
  onFileSelected(event:any){
    const file = event.target.files[0];
    if (file) {
      this.employee.file = file;
    }
  }
  empInfo:string="";
  onEmpSubmit(formEmp:any){
    // console.log(formEmp.value);
    // console.log(this.employee);
    this.empInfo = `${this.employee.fullname},
                    ${this.employee.email},
                    ${this.employee.mobile},
                    ${this.employee.pass},
                    ${this.employee.confpass},
                    ${this.employee.dob},
                    ${this.employee.technology},
                    ${this.employee.experience},
                    ${this.employee.file?.name}
                   `
  }










}
