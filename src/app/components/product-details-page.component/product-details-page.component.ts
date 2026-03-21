import {Component, inject, OnInit} from '@angular/core';
import {CurrencyPipe, TitleCasePipe} from '@angular/common';
import {ActivatedRoute, RouterLink} from '@angular/router';
import {Product, ProductService} from '../../services/product.service';
import {CartService} from '../../services/cart.service';

@Component({
  selector: 'app-product-details-page',
  imports: [
    TitleCasePipe,
    CurrencyPipe,
    RouterLink
  ],
  templateUrl: './product-details-page.component.html',
  styleUrl: './product-details-page.component.scss',
})
export class ProductDetailsPageComponent implements OnInit {
 
   private route = inject(ActivatedRoute);
  private productService = inject(ProductService);
  private cartService = inject(CartService);

  product: Product | null = null;
  loading = false;
  error = '';

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.loading = true;

    this.productService.getProductById(id).subscribe({
      next: product => {
        this.product = product;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load product details';
        this.loading = false;
      }
    });
  }

  addToCart() {
    if (this.product) {
      this.cartService.addToCart(this.product);
    }
  }

}
