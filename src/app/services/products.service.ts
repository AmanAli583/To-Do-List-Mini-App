import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ProductsService {
 constructor(){ 
  console.log("product");
 }
 getProductList(){
  return[
    {name:'mobile', brand: 'samsung', price:'36782'},
     {name:'laptop', brand: 'hp', price:'36567'},
      {name:'washing machine', brand: 'milton', price:'45782'}
  ]
 }
}
