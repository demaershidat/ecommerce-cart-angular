import { ResolveFn } from '@angular/router';
import { ProductModel } from '../models/product.model';
import { inject } from '@angular/core';
import { ProductService } from '../services/product-Service/product-service';

export const productResolver: ResolveFn<ProductModel[]> = () => {
  
  return inject(ProductService).getProducts();
};