import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../../models/product.model';

// Concept cle : composant "enfant", reutilisable, qui affiche UN produit
@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.css']
})
export class ProductCardComponent {

  // @Input() : le composant PARENT transmet une donnee a ce composant ENFANT
  // (Property Binding : <app-product-card [product]="p">)
  @Input() product!: Product;

  // @Output() : le composant ENFANT previent le PARENT qu'un evenement s'est produit
  // (Event Binding : <app-product-card (supprimer)="onSupprimer($event)">)
  @Output() supprimer = new EventEmitter<number>();

  onSupprimerClick(): void {
    this.supprimer.emit(this.product.id);
  }
}
