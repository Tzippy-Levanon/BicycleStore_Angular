import { Component } from '@angular/core';
import { CustomersService } from '../../services/customers.service';
import { Router } from '@angular/router';
import swal from 'sweetalert';
import { ShoppingsService } from '../../services/shoppings.service';
import { FormsModule } from '@angular/forms';
import { Location } from '@angular/common';
import { ButtonComponent } from '../button/button.component';
import { Products } from '../../classes/products';
import { ShoppingDetails } from '../../classes/shoppingDetails';

@Component({
  selector: 'app-payment',
  standalone: true,
  imports: [FormsModule, ButtonComponent],
  templateUrl: './payment.component.html',
  styleUrl: './payment.component.css'
})

// קומפוננטה לביצוע תשלום
export class PaymentComponent {

  constructor(public cs: CustomersService, public ps: ShoppingsService, public r: Router, public l: Location) { }

  name: string = ""
  cardNumber: string = ""
  address: string = ""
  cvv: string = ""
  expiryDate: string = ""

  // תשלום
  pay() {
    this.ps.updateShopping(this.ps.shoppings).subscribe(
      data => {
        console.log(data, this.ps.shoppings);

        if (data == -1) {
          swal("info", `There is not anough products in the inventory or you don't have items in your cart`, "info")
          return
        }

        if (data == 1) {
          swal("successfully", "The payment was received in the system and approved by the credit card company.", "success")
          this.ps.products = new Array<Products>()
          this.ps.shoppings = new Array<ShoppingDetails>()
          this.ps.count()
          this.r.navigate(['Home'])
        }
      },
      err => console.log("error: " + err.message)
    )
  }
}