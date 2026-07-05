import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { Product } from '../models/product.model';

// Concept cle : le Service + l'Injection de Dependances (DI)
// @Injectable({ providedIn: 'root' }) : Angular cree une seule instance de ce service
// (singleton) et l'injecte automatiquement dans n'importe quel composant qui le demande
// dans son constructeur, sans jamais faire de "new ProductService()" a la main.
@Injectable({
  providedIn: 'root'
})
export class ProductService {

  // Donnees simulees (en attendant un vrai backend Spring Boot, voir Activites Pratiques 2 et 3)
  private products: Product[] = [
    { id: 1, name: 'Ordinateur portable', price: 8500, quantity: 10, inStock: true },
    { id: 2, name: 'Souris sans fil',     price: 120,  quantity: 50, inStock: true },
    { id: 3, name: 'Clavier mecanique',   price: 450,  quantity: 0,  inStock: false },
    { id: 4, name: 'Ecran 24 pouces',     price: 1600, quantity: 8,  inStock: true },
  ];

  // On retourne un Observable (RxJS) pour imiter le comportement d'un appel HTTP asynchrone
  // (avec HttpClient, getProducts() renverrait exactement le meme type de resultat)
  getProducts(): Observable<Product[]> {
    return of(this.products);
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  addProduct(product: Product): void {
    product.id = this.products.length > 0
        ? Math.max(...this.products.map(p => p.id)) + 1
        : 1;
    this.products = [...this.products, product];
  }

  deleteProduct(id: number): void {
    this.products = this.products.filter(p => p.id !== id);
  }
}
