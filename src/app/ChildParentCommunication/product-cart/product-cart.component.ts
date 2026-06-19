import { Component, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-product-cart',
  templateUrl: './product-cart.component.html',
  styleUrls: ['./product-cart.component.css']
})
export class ProductCartComponent {
  @Output() addToCart: EventEmitter<void> = new EventEmitter<void>();

  onAddToCart(){
    this.addToCart.emit();
  }
}
