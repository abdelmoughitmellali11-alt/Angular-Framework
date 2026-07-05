import { Component, OnInit } from '@angular/core';
import { Product } from '../../models/product.model';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-products-list',
  templateUrl: './products-list.component.html',
  styleUrls: ['./products-list.component.css']
})
export class ProductsListComponent implements OnInit {

  products: Product[] = [];
  motCle: string = ''; // pour la recherche, utilise avec [(ngModel)]

  // Injection de dependances : Angular fournit automatiquement l'instance de ProductService
  // (aucun "new" a ecrire ici)
  constructor(private productService: ProductService) { }

  // OnInit : hook du cycle de vie du composant, appele juste apres sa creation
  ngOnInit(): void {
    this.productService.getProducts().subscribe(data => {
      this.products = data;
    });
  }

  get produitsFiltres(): Product[] {
    if (!this.motCle) return this.products;
    return this.products.filter(p =>
        p.name.toLowerCase().includes(this.motCle.toLowerCase()));
  }

  onSupprimer(id: number): void {
    this.productService.deleteProduct(id);
    this.products = this.products.filter(p => p.id !== id);
  }
}
