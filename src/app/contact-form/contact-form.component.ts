import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-contact-form',
  templateUrl: './contact-form.component.html',
  styleUrls: ['./contact-form.component.css']
})
export class ContactFormComponent {
    name : string = '';
    email : string = '';
    message : string = '';
    onSubmit(){
      console.log('Name:', this.name);
      console.log('Email:', this.email);
      console.log('Message:', this.message);
    }
}
