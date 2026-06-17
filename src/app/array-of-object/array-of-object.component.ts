import { Component } from '@angular/core';

@Component({
  selector: 'app-array-of-object',
  templateUrl: './array-of-object.component.html',
  styleUrls: ['./array-of-object.component.css']
})
export class ArrayOfObjectComponent {
  students = [
    { name: 'Manikandan', age: 25, city: 'Chennai' },
    { name: 'Arun', age: 22, city: 'Bangalore' },
    { name: 'Priya', age: 24, city: 'Mumbai' },
    { name: 'Karthik', age: 23, city: 'Hyderabad' } 
  ]
}
