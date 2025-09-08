
import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { ProductsService } from './services/products.service';
import { FormsModule } from '@angular/forms';
// import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
// import { User } from './user/user';
// import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
 task= " ";
 tasklist : {id: number, task: string}[] = []

 addTask(){
  this.tasklist.push({id:this.tasklist.length +1, task: this.task})
  this.task= ' '
  console.log(this.tasklist);
 }
 deleteTask(taskId: number){
  this.tasklist = this.tasklist.filter((item)=> item.id!= taskId);
 }
}
