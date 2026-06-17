import { Component } from '@angular/core';
@Component({
  selector: 'app-mode-changer',
  templateUrl: './mode-changer.component.html',
  styleUrls: ['./mode-changer.component.css']
})
export class ModeChangerComponent {
    isVisible: boolean = false;
    isDarkMode: boolean = true;
    toggleVisibility(){
      this.isVisible = !this.isVisible;
    }
    toggleMode(){
      this.isDarkMode = !this.isDarkMode;
    }
}
