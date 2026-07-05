# Compte rendu — Activité Pratique N°4 : Angular Framework (Partie 1)

**Module :** Frameworks Front-End — Angular
**Enseignant :** Mohamed YOUSSFI
**Vidéo à suivre :** https://www.youtube.com/watch?v=7cy5MMkoMTo

**Objectif :** comprendre et pratiquer les concepts de base d'Angular : composants, data
binding, directives, services, injection de dépendances, pipes et routing.

---

## Sommaire

- [1. Structure du projet](#1-structure-du-projet)
- [2. Les composants](#2-les-composants)
- [3. Le data binding](#3-le-data-binding)
- [4. Les directives structurelles](#4-les-directives-structurelles)
- [5. Les services et l'injection de dépendances](#5-les-services-et-linjection-de-dépendances)
- [6. Les pipes](#6-les-pipes)
- [7. Le routing](#7-le-routing)
- [8. Communication entre composants](#8-communication-entre-composants)
- [Comment lancer l'application](#comment-lancer-lapplication)
- [Journal des commits](#journal-des-commits)
- [Conclusion](#conclusion)

---

## 1. Structure du projet

```
src/app/
 ├── models/
 │    └── product.model.ts          -> interface TypeScript decrivant un produit
 ├── services/
 │    └── product.service.ts        -> logique metier + acces aux donnees (DI)
 ├── pipes/
 │    └── etat-stock.pipe.ts        -> pipe personnalise
 ├── components/
 │    ├── home/                     -> page d'accueil
 │    ├── about/                    -> page "a propos"
 │    ├── products-list/            -> liste des produits (parent)
 │    ├── product-card/             -> carte d'un produit (enfant, reutilisable)
 │    └── add-product/              -> formulaire d'ajout
 ├── app.component.ts/html/css      -> composant racine (navbar + router-outlet)
 ├── app.module.ts                  -> module principal, declare tous les composants
 └── app-routing.module.ts          -> configuration des routes
```

Ce projet reprend volontairement la thématique "gestion des produits" des Activités
Pratiques N°2 et N°3 (Spring Data JPA, Spring MVC), afin d'illustrer comment un frontend
Angular consommerait, à terme, une vraie API REST Spring Boot.

📁 Code : [`produits-angular-app/`](produits-angular-app)

## 2. Les composants

Un composant Angular regroupe 3 éléments : une classe TypeScript (logique), un template
HTML (vue), et une feuille de style CSS. Exemple minimal (`home.component.ts`) :

```typescript
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html'
})
export class HomeComponent { }
```

Le `selector` (`app-home`) permet ensuite d'utiliser ce composant comme une balise HTML
personnalisée : `<app-home></app-home>`.

📁 Code : [`components/home/`](produits-angular-app/src/app/components/home)

## 3. Le data binding

Angular propose 4 façons de lier les données entre la classe TypeScript et le template HTML :

| Type | Syntaxe | Exemple | Sens |
|---|---|---|---|
| Interpolation | `{{ }}` | `{{ product.name }}` | Composant → Vue |
| Property binding | `[ ]` | `[product]="p"` | Composant → Vue |
| Event binding | `( )` | `(click)="onSupprimerClick()"` | Vue → Composant |
| Two-way binding | `[( )]` | `[(ngModel)]="motCle"` | Les deux sens |

Le two-way binding avec `ngModel` est utilisé dans le champ de recherche
(`products-list.component.html`) et dans le formulaire d'ajout (`add-product.component.html`) —
il nécessite d'importer `FormsModule` dans `app.module.ts`.

📁 Exemples : [`product-card.component.html`](produits-angular-app/src/app/components/product-card/product-card.component.html) · [`add-product.component.html`](produits-angular-app/src/app/components/add-product/add-product.component.html)

## 4. Les directives structurelles

```html
<div class="col-md-4" *ngFor="let p of produitsFiltres">
  <app-product-card [product]="p" (supprimer)="onSupprimer($event)"></app-product-card>
</div>

<p *ngIf="produitsFiltres.length === 0">Aucun produit trouve.</p>

<div [ngClass]="{'border-danger': !product.inStock}"> ... </div>
```

- `*ngFor` : répète un élément HTML pour chaque élément d'un tableau (comme `th:each` en
  Thymeleaf, vu à l'Activité Pratique N°3).
- `*ngIf` : affiche ou masque un élément selon une condition.
- `[ngClass]` : ajoute/retire dynamiquement des classes CSS selon une condition.

📁 Code : [`products-list.component.html`](produits-angular-app/src/app/components/products-list/products-list.component.html)

## 5. Les services et l'injection de dépendances

```typescript
@Injectable({ providedIn: 'root' })
export class ProductService {
  getProducts(): Observable<Product[]> { ... }
  addProduct(product: Product): void { ... }
  deleteProduct(id: number): void { ... }
}
```

`@Injectable({ providedIn: 'root' })` indique à Angular de créer **une seule instance**
(singleton) de ce service pour toute l'application, et de l'injecter automatiquement dans le
constructeur de n'importe quel composant qui en a besoin :

```typescript
constructor(private productService: ProductService) { }
```

C'est le même principe d'**inversion de contrôle** que Spring (voir Activité Pratique N°1) —
seul le "conteneur" change (Angular au lieu de Spring).

`getProducts()` retourne un `Observable<Product[]>` (bibliothèque RxJS) plutôt qu'un simple
tableau, afin de préparer le terrain pour un vrai appel HTTP asynchrone
(`HttpClient.get<Product[]>(url)`) qui aurait exactement la même signature.

📁 Code : [`product.service.ts`](produits-angular-app/src/app/services/product.service.ts)

## 6. Les pipes

Un pipe transforme une donnée juste avant son affichage, sans modifier la donnée d'origine.

**Pipe intégré** (`currency`) :
```html
{{ product.price | currency:'MAD':'symbol':'1.2-2' }}
```

**Pipe personnalisé** (`etatStock`) :
```typescript
@Pipe({ name: 'etatStock' })
export class EtatStockPipe implements PipeTransform {
  transform(quantity: number): string {
    if (quantity === 0) return 'Rupture de stock';
    if (quantity < 5) return 'Stock faible';
    return 'En stock';
  }
}
```
Utilisation dans le template : `{{ product.quantity | etatStock }}`

📁 Code : [`etat-stock.pipe.ts`](produits-angular-app/src/app/pipes/etat-stock.pipe.ts)

## 7. Le routing

```typescript
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsListComponent },
  { path: 'products/new', component: AddProductComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];
```

Dans le composant racine, `<router-outlet>` est la zone où s'affiche le composant
correspondant à l'URL actuelle, et `routerLink` remplace les liens `<a href="...">`
classiques pour naviguer **sans recharger la page** (c'est le principe d'une Single Page
Application) :

```html
<a routerLink="/products" routerLinkActive="active">Produits</a>
<router-outlet></router-outlet>
```

📁 Code : [`app-routing.module.ts`](produits-angular-app/src/app/app-routing.module.ts) · [`app.component.html`](produits-angular-app/src/app/app.component.html)

## 8. Communication entre composants

Le composant `ProductsListComponent` (parent) affiche une liste de `ProductCardComponent`
(enfant), un par produit :

**Parent → Enfant** (`@Input`) :
```typescript
@Input() product!: Product;
```
```html
<app-product-card [product]="p"></app-product-card>
```

**Enfant → Parent** (`@Output` + `EventEmitter`) :
```typescript
@Output() supprimer = new EventEmitter<number>();
onSupprimerClick(): void { this.supprimer.emit(this.product.id); }
```
```html
<app-product-card (supprimer)="onSupprimer($event)"></app-product-card>
```

📁 Code : [`product-card.component.ts`](produits-angular-app/src/app/components/product-card/product-card.component.ts) · [`products-list.component.ts`](produits-angular-app/src/app/components/products-list/products-list.component.ts)

---

## Comment lancer l'application

```bash
cd produits-angular-app
npm install
ng serve
```

Puis ouvrir : http://localhost:4200

> Si `ng` n'est pas reconnu, installer Angular CLI globalement au préalable :
> `npm install -g @angular/cli`

---

## Journal des commits

> Tableau à compléter au fur et à mesure de la séance réelle (commit + push toutes les 30 min) :

| Heure | Contenu du commit |
|---|---|
| Début de séance | Initialisation du projet Angular (structure, configuration) |
| +30 min | Modèle Product + ProductService (service, DI, Observable) |
| +30 min | Composant ProductCard (Input/Output, data binding, ngClass) |
| +30 min | Composant ProductsList (ngFor, ngIf, recherche avec ngModel) |
| +30 min | Pipe personnalisé EtatStock + pipe intégré currency |
| +30 min | Composant AddProduct (formulaire, ngModel, navigation programmatique) |
| +30 min | Routing (app-routing.module.ts) + navbar avec routerLink |
| Fin de séance | Finalisation de l'app.module.ts + rédaction du compte rendu |

---

## Conclusion

Ce TP couvre les fondamentaux d'Angular :

- **Composants** : brique de base de l'interface (classe + template + style).
- **Data binding** : les 4 façons de synchroniser données et affichage.
- **Directives** : `*ngFor`, `*ngIf`, `[ngClass]` pour rendre le template dynamique.
- **Services + DI** : centraliser la logique métier et la partager entre composants, sur le
  même principe d'inversion de contrôle que Spring côté backend.
- **Pipes** : transformer l'affichage d'une donnée sans toucher à la donnée elle-même.
- **Routing** : construire une Single Page Application avec plusieurs "pages" virtuelles.
- **Communication parent/enfant** : `@Input`/`@Output` pour faire circuler données et
  événements entre composants.

Cette base est directement réutilisable pour une future Partie 2 qui remplacerait le
`ProductService` simulé par un vrai appel HTTP (`HttpClient`) vers l'API Spring Boot
développée dans les Activités Pratiques N°2 et N°3.
