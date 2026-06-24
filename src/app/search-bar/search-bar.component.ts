import { Component } from '@angular/core';


@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.css']
})
export class SearchBarComponent {
  searchString: string ='';
  product: string[] = [
    'laptop',
    'mobile',
    'tablet',
    'keyboard',
    'mouse',
    'monitor',
    'printer',
    'scanner',
    'headphones',
    'speakers'
  ];
  
  get filteredProducts(): string[] {
    return this.product.filter(prod => prod.toLowerCase().includes(this.searchString.toLowerCase()));
  }
}
