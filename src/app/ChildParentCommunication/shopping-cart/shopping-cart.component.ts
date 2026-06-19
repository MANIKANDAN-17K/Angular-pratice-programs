import { Component } from '@angular/core';

@Component({
  selector: 'app-shopping-cart',
  templateUrl: './shopping-cart.component.html',
  styleUrls: ['./shopping-cart.component.css']
})
export class ShoppingCartComponent {
  message: string ="Items not selected";
  onHandleAddToCart(){
    this.message ="Items selected";
  }

}
