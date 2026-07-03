import { Component, OnInit } from '@angular/core';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent implements OnInit {
    title = 'dymamic5';
registerForm!:FormGroup
  constructor(){

  }
  ngOnInit(): void {
   this.createForm();
   this.onAddskills();
 }
 createForm(){
  this.registerForm=new FormGroup({
    skills:new FormArray([])
  })
 }

 get SkillsArray(){
  return this.registerForm.get('skills') as FormArray
 }

 onAddskills(){
  if(this.registerForm.valid && this.SkillsArray.length<5){
  let formgroupskills=new FormGroup({
    skillName:new FormControl(null,[Validators.required,Validators.minLength(2),Validators.maxLength(40)]),
    proficiency:new FormControl(null,[Validators.required]),
    yearsExp:new FormControl(null,[Validators.required,Validators.pattern('^[0-9]+$')])
  })
  this.SkillsArray.push(formgroupskills);
}
 }

 onRemove(id:number){
  this.SkillsArray.removeAt(id)
 }
}
