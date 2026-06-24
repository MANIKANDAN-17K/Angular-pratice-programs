import { Component } from '@angular/core';

@Component({
  selector: 'app-dialog',
  templateUrl: './dialog.component.html',
  styleUrls: ['./dialog.component.css']
})
export class DialogComponent {
    modelState: boolean = false;
    isOpen() {
        this.modelState = true;
    }
    isClose(){
        this.modelState = false;
    }
}
