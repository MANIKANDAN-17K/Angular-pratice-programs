import { Component } from '@angular/core';

@Component({
  selector: 'app-tab-navi',
  templateUrl: './tab-navi.component.html',
  styleUrls: ['./tab-navi.component.css']
})
export class TabNaviComponent {

  activeTab: string = 'Home';
  setActiveTab(tab: string){
    this.activeTab = tab;
  }
}
