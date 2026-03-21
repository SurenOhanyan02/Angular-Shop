import {Component, inject} from '@angular/core';
import {CurrencyPipe, TitleCasePipe} from '@angular/common';
import {RouterLink} from '@angular/router';
import {CartService} from '../../services/cart.service';

@Component({
  selector: 'app-cart-page',
  imports: [
    TitleCasePipe,
    CurrencyPipe,
    RouterLink
  ],
  templateUrl: './cart-page.component.html',
  styleUrl: './cart-page.component.scss',
})
export class CartPageComponent {
    cartService = inject(CartService);

}
