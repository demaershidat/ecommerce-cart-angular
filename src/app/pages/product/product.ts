import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subject, Observable } from 'rxjs';
import { debounceTime, distinctUntilChanged, map, startWith } from 'rxjs/operators';
import { ProductModel } from '../../models/product.model';
import { CartService } from '../../services/cart-Service/cart-service';

@Component({
  selector: 'app-product',
  templateUrl: './product.html',
  styleUrls: ['./product.scss'],
  standalone: false
})
export class Product implements OnInit {

  private searchSubject = new Subject<string>();

  filteredProducts$!: Observable<ProductModel[]>;
  private products: ProductModel[] = [];

  loading = true;
  error = false;

  constructor(
    private route: ActivatedRoute,
    private cartService: CartService
  ) {}

  ngOnInit(): void {

    this.products = this.route.snapshot.data['products'] || [];
    this.loading = false;

    this.filteredProducts$ = this.searchSubject.pipe(
      startWith(''),
      debounceTime(300),
      distinctUntilChanged(),
      map(query => {
        const q = query.toLowerCase().trim();

        if (!q) return this.products;

        return this.products.filter(p =>
          p.title.toLowerCase().includes(q)
        );
      })
    );
  }

  onSearch(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.searchSubject.next(value);
  }

  addToCart(product: ProductModel) {
    this.cartService.addToCart(product);
  }
}