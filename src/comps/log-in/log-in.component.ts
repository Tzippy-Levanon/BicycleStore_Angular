import { Component, OnInit } from '@angular/core';
import { Customers } from '../../classes/customers';
import { CustomersService } from '../../services/customers.service';
import swal from 'sweetalert';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
import { ButtonComponent } from '../button/button.component';
import { ShoppingsService } from '../../services/shoppings.service';

@Component({
  selector: 'app-log-in',
  standalone: true,
  imports: [FormsModule, ButtonComponent],
  templateUrl: './log-in.component.html',
  styleUrl: './log-in.component.css'
})

// קומפוננטה לכניסה והרשמה
export class LogInComponent implements OnInit {

  constructor(public cs: CustomersService, public ps: ShoppingsService, public r: Router, public l: Location) { }

  ngOnInit(): void {
    this.getAllCust()

    // לצורך בדיקת תקינות של התאריך
    const today = new Date()
    this.today = today.toISOString().split("T")[0]
  }

  cust: Customers = new Customers("", "", "")
  allC: Array<Customers> = new Array<Customers>()
  today: string = ""

  // קבלת כל הלקוחות
  getAllCust() {
    this.cs.getAll().subscribe(
      data => {
        this.allC = data
        console.log(this.allC, this.cs.currentCust);
      },
      err => console.log("error: " + err.message)
    )
  }

  // הרשמה
  signUp() {
    this.cs.signUp(this.cust).subscribe(
      data => {
        if (data) {
          this.cs.getAll().subscribe(
            customers => {
              this.allC = customers;
              this.cs.currentCust = this.allC.find(x => x.Email === this.cust.Email && x.CustName === this.cust.CustName)!;
  
              this.isCartNotEmpty();
              swal(`Hello ${this.cs.currentCust.CustName}!`, "You have successfully signed up. Welcome to Our Store!", "success");
              this.r.navigate(['./Products']);
  
              this.cust = new Customers("", "", "");
              this.cs.flagSignUp = false;
              this.cs.formType = "Log In";
            },
            err => console.log("Error loading customers: " + err.message)
          );
        }
      },
      err => console.log(err.message)
    )
  }

  // אישור
  submit() {
    if (this.cs.flagSignUp)
      this.signUp()
    else if (this.findByNameAndEmail() == undefined) {
      swal("info", "Unidentified customer. You are being redirected to registration.", "info");
      this.cs.logInCust = this.cust
      this.cs.flagSignUp = true
      this.cs.formType = "Sign Up"
      this.r.navigate(['./LogIn'])
    }
    else {
      this.cs.currentCust = this.findByNameAndEmail()
      console.log(this.cs.currentCust);
      this.isCartNotEmpty()
      swal(`Hello ${this.cs.currentCust.CustName}!`, " You have successfully signed up. Welcome to Our Store!", "success");
      this.l.back()
    }
  }

  // עדכון קוד לקוח בפרטי הקניה במקרה ששם בסל פרטי קניה לפני ביצוע כניסה
   isCartNotEmpty() {
    if (this.ps.shoppings.length > 0) {
      for (let index = 0; index < this.ps.shoppings.length; index++) {
        this.ps.shoppings[index].CustId = this.cs.currentCust.CustId!
      }
    }
  }

  findByNameAndEmail(){
    return this.allC.find(x => x.Email == this.cust.Email && x.CustName == this.cust.CustName)!
  }
}