import {Component, effect, inject, OnInit, signal} from '@angular/core';
import {Product, ProductService} from '../../services/product.service';
import {CartService} from '../../services/cart.service';
import {ProductFilterComponent} from '../product-filter.component/product-filter.component';
import {RouterLink} from '@angular/router';
import {CurrencyPipe, TitleCasePipe} from '@angular/common';

@Component({
  selector: 'app-products-page',
  imports: [
    ProductFilterComponent,
    RouterLink,
    TitleCasePipe,
    CurrencyPipe
  ],
  templateUrl: './products-page.component.html',
  styleUrl: './products-page.component.scss',
})
export class ProductsPageComponent implements OnInit {
   private productService = inject(ProductService);
  cartService = inject(CartService);

  products: Product[] = [];
  loading = false;
  error = '';

  search = '';
  category = 'all';
  sort = 'default';

  currentPage = 1;
  pageSize = 8;

  darkMode = signal(this.loadDarkMode());

  ngOnInit() {
    this.loading = true;

    this.productService.getProducts().subscribe({
      next: products => {
        this.products = products;
        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load products';
        this.loading = false;
      }
    });
  }

  onFilterChange(filter: { search: string; category: string; sort: string }) {
    this.search = filter.search;
    this.category = filter.category;
    this.sort = filter.sort;
    this.currentPage = 1;
  }

  filteredProducts() {
    let list = this.products.filter(product => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(this.search.toLowerCase());

      const matchesCategory =
        this.category === 'all' || product.category === this.category;

      return matchesSearch && matchesCategory;
    });

    if (this.sort === 'low') {
      list = [...list].sort((a, b) => a.price - b.price);
    }

    if (this.sort === 'high') {
      list = [...list].sort((a, b) => b.price - a.price);
    }

    return list;
  }

  paginatedProducts() {
    const start = (this.currentPage - 1) * this.pageSize;
    const end = start + this.pageSize;
    return this.filteredProducts().slice(start, end);
  }

  totalPages() {
    return Math.ceil(this.filteredProducts().length / this.pageSize);
  }

  nextPage() {
    if (this.currentPage < this.totalPages()) {
      this.currentPage++;
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product);
  }

  toggleDarkMode() {
    const value = !this.darkMode();
    this.darkMode.set(value);
    localStorage.setItem('shop-dark-mode', JSON.stringify(value));
  }

  private loadDarkMode(): boolean {
    const saved = localStorage.getItem('shop-dark-mode');
    return saved ? JSON.parse(saved) : false;
  }

  constructor() {
    effect(() => {
      console.log('Cart count:', this.cartService.totalCount());
    });
  }

}
