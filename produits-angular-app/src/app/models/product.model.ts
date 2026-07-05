// Modele de donnees (interface TypeScript), utilise partout dans l'application
export interface Product {
  id: number;
  name: string;
  price: number;
  quantity: number;
  inStock: boolean;
}
