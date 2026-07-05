import { Pipe, PipeTransform } from '@angular/core';

// Concept cle : les Pipes (integres comme {{ prix | currency }}, ou personnalises comme ici)
// Un pipe transforme une donnee juste avant de l'afficher dans le template, sans modifier
// la donnee d'origine dans le composant.
@Pipe({
  name: 'etatStock'
})
export class EtatStockPipe implements PipeTransform {

  transform(quantity: number): string {
    if (quantity === 0) {
      return 'Rupture de stock';
    } else if (quantity < 5) {
      return 'Stock faible';
    } else {
      return 'En stock';
    }
  }
}
