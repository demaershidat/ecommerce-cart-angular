import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Product } from './pages/product/product';
import { Cart } from './pages/cart/cart';
import { Header } from './shared/header/header';
import { HttpClientModule } from '@angular/common/http';
import { CurrencyPipePipe } from './pipe/currency-pipe-pipe';

@NgModule({
  declarations: [
    App,
    Product,
    Cart,
    Header,
    CurrencyPipePipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [App]
})
export class AppModule { }