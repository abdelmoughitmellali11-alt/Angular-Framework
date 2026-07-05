import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ProductsListComponent } from './components/products-list/products-list.component';
import { AddProductComponent } from './components/add-product/add-product.component';

// Concept cle : le Routing. Chaque URL est associee a un composant a afficher
// dans la zone <router-outlet> du composant racine.
const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'products', component: ProductsListComponent },
  { path: 'products/new', component: AddProductComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' } // route par defaut si l'URL ne correspond a rien
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
