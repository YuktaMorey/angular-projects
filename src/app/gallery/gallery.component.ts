import { Component } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-gallery',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './gallery.component.html',
  styleUrl: './gallery.component.css'
})
export class GalleryComponent {
  // REACTIVE FORMS
  form=new FormGroup({
    email:new FormControl('',[Validators.required,Validators.email]),
  })
  info(){
    alert(this.form.value.email);
  }


  addform=new FormGroup({
    num1:new FormControl('',[Validators.required]),
    num2:new FormControl('',[Validators.required]),
  })
  res:number=0
  add(num1:any,num2:any){
    this.res=Number(num1)+Number(num2);
  }
}
