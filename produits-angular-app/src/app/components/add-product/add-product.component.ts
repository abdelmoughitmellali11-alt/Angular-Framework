import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-add-product',
  templateUrl: './add-product.component.html'
})
export class AddProductComponent {

  // Les proprietes du formulaire sont liees aux champs via [(ngModel)]
  name: string = '';
  price: number = 0;
  quantity: number = 0;

  constructor(private productService: ProductService, private router: Router) { }

  onSubmit(): void {
    const nouveauProduit: Product = {
      id: 0, // sera recalcule dans le service
      name: this.name,
      price: this.price,
      quantity: this.quantity,
      inStock: this.quantity > 0
    };
    this.productService.addProduct(nouveauProduit);
    this.router.navigate(['/products']); // navigation programmatique
  }
}
