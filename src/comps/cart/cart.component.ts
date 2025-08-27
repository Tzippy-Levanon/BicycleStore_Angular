import { Component, OnInit } from '@angular/core';
import { Products } from '../../classes/products';
import { CurrencyPipe, DatePipe, Location } from '@angular/common';
import { ButtonComponent } from '../button/button.component';
import { ShoppingsService } from '../../services/shoppings.service'; 
import { CustomersService } from '../../services/customers.service';
import { Router } from '@angular/router';
import swal from 'sweetalert';
import swal2 from 'sweetalert2';
import { ShoppingDetails } from '../../classes/shoppingDetails';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CurrencyPipe,ButtonComponent],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.css'
})

export class CartComponent implements OnInit {

  constructor( public ps: ShoppingsService, public custS: CustomersService, public r: Router, public l:Location) { }
  ngOnInit(): void {
    this.allP = this.ps.products
   
  }
 // כל המוצרים שבסל
  allP: Array<Products> = new Array<Products>()

  // הוספה לכמות שבסל
  plus(id:number){
    let index2=this.ps.shoppings.findIndex(x =>x.ProdId==id)
    this.ps.shoppings[index2].Qty++
    console.log(this.ps.shoppings);
  this.ps.count()
  }

  // הפחתה מהכמות שבסל
  minus(id:number){
    let index2=this.ps.shoppings.findIndex(x =>x.ProdId==id)
    this.ps.shoppings[index2].Qty--
    console.log( this.ps.shoppings);
    if (this.ps.shoppings[index2].Qty == 0) {
      this.remove(id)
    }  
    this.ps.count()
  }

  // הסרה מהסל
  remove(id:number){
    let index1=this.ps.products.findIndex(x=> x.ProdId==id)
    this.ps.products.splice(index1,1)
    let index2=this.ps.shoppings.findIndex(x =>x.ProdId==id)
    this.ps.shoppings.splice(index2,1)
    //this.allP = this.cs.products
    this.ps.count()
    console.log(this.ps.products,this.ps.shoppings);
  }

  // קבלת פריט קניה בודד
  oneShoppingD(id: number) {
    return this.ps.shoppings.find(x => x.ProdId == id)
  }

  // שמירת הקניה (המוצרים שבסל)
  save() {
    if (this.custS.currentCust.CustName == "") {
      swal("info", "Please log in before making a purchase.", "info");
      this.r.navigate(['LogIn']);
      return
    }
    else {
      console.log(this.ps.shopping(this.ps.shoppings));
      console.log(this.ps.shoppings, this.custS.currentCust); 
    }
      this.ps.shopping(this.ps.shoppings).subscribe(
        data => {
          if (data.shoppingId == -1) {
            swal("info", `There is not anough ${data.outOfStock} in the inventory or you don't have items in your cart`, "info")
            return
          }
          for (let item of this.ps.shoppings) {
            item.ShoppingId = data.shoppingId;
          }
          swal2.fire({
            title: `Total amount to be paid: ${data.totalPrice.toFixed(2)}₪`,
            text: "Do you want to pay now?",
            icon: "question",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "completing and paying",
            cancelButtonText: "exit"
          }).then((result) => {
            if (result.isConfirmed) {
              this.r.navigate(['Payments'])
            }
            else
              this.l.back()
          })
        },
        err => console.log("error: " + err.message)
      )
    }
  }

