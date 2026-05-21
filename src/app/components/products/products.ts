import { Component, OnInit, signal } from '@angular/core';
import { ApiHttpService } from '../../services/api-http.service';
import { Product } from '../../models/product.model';
import { ProductsFilter } from '../../models/product-filter.model';

@Component({
  selector: 'app-products',
  standalone: false,
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnInit {

  loading = signal<boolean>(false);
  productsList =  signal<Product[]>([]);




  constructor(private apiHttpService: ApiHttpService) {}

  ngOnInit(): void {
    this.fetchProducts();
  }

  fetchProducts() {
  

    this.loading.set(true);


      this.apiHttpService.getProductsByFilter().subscribe({
        next: (data: Product[]) => {
          this.productsList.set(data);
               this.loading.set(false);
             },
  
    });
  }
}
