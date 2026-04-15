import { Component } from '@angular/core';
import { CartService } from '../../services/cart-Service/cart-service';
import { map, Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: false,
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  count$!: Observable<number>;

  constructor(private cartService: CartService) {
    this.count$ = this.cartService.cart$.pipe(
      map(items => items.reduce((total, item) => total + item.quantity, 0))
    );
  }
}