import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { HomeComponent } from './components/home/home.component';
import { AboutComponent } from './components/about/about.component';
import { ProductsListComponent } from './components/products-list/products-list.component';
import { ProductCardComponent } from './components/product-card/product-card.component';
import { AddProductComponent } from './components/add-product/add-product.component';

import { EtatStockPipe } from './pipes/etat-stock.pipe';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    AboutComponent,
    ProductsListComponent,
    ProductCardComponent,
    AddProductComponent,
    EtatStockPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule // necessaire pour utiliser [(ngModel)] dans les templates
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
