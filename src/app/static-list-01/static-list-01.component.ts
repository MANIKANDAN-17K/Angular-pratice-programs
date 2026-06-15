import { Component } from '@angular/core';

@Component({
  selector: 'app-static-list-01',
  templateUrl: './static-list-01.component.html',
  styleUrls: ['./static-list-01.component.css']
})
export class StaticList01Component {
  fruits: string[] = [
    'Apple',
    'Banana',
    'Cherry',
    'Date',
    'Elderberry'
  ]

}
