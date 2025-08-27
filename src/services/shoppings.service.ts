import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ShoppingDetails } from '../classes/shoppingDetails';
import { Observable } from 'rxjs';
import { Products } from '../classes/products';
import { Router } from '@angular/router';
import { CustomersService } from './customers.service';
import swal from 'sweetalert';

@Injectable({
  providedIn: 'root'
})
export class ShoppingsService {

  constructor(public http: HttpClient, public cs: CustomersService, public r: Router) { }

  basicUrl: string = "https://localhost:7233/api/Shopping/"

  products: Array<Products> = new Array<Products>()
  shoppings: Array<ShoppingDetails> = new Array<ShoppingDetails>()

  shopping(ls: Array<ShoppingDetails>): Observable<{ shoppingId: number, totalPrice: number,outOfStock: Array<ShoppingDetails>}> {
    return this.http.post<{ shoppingId: number, totalPrice: number,outOfStock: Array<ShoppingDetails> }>(this.basicUrl, ls);
  }

  // פונקצית עדכון קניה
  updateShopping(ls: Array<ShoppingDetails>): Observable<number> {
    return this.http.patch<number>(this.basicUrl, ls)
  }

  // הוספה לסל
  addToCart(p: Products) {
    console.log(this.cs.currentCust);

    if (this.products.find(x => x.ProdId == p.ProdId) != undefined) {
      this.shoppings.find(x => x.ProdId == p.ProdId)!.Qty += 1
    }
    else {
      this.products.push(p)
      let sd = new ShoppingDetails(0, p.ProdId!, this.cs.currentCust.CustId!, 1)
      this.shoppings.push(sd)
      swal("successfully", `The product: ${p.ProdName} \n has been successfully added to the shopping cart.`, "success")
      console.log(sd);
    }
    this.count()
    console.log(this.products, this.shoppings);
  }

  count(){
    let c=0
    for (let item of this.shoppings) {
      c+= item.Qty   
    }
    return c
  }
}