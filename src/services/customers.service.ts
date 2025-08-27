import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Customers } from '../classes/customers';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CustomersService {

  constructor(public http: HttpClient) { }

  basicUrl: string = "https://localhost:7233/api/Customer/"

  currentCust: Customers = new Customers("", "", "")
  logInCust: Customers = new Customers("", "", "")
  flagSignUp: boolean = false
  formType: string = "Log In"

  // פונקציה להרשמת לקוח חדש
  signUp(cust: Customers): Observable<boolean> {
    return this.http.post<boolean>(this.basicUrl, cust)
  }

  // פונקציה לקבלת כל הלקוחות
  getAll(): Observable<Array<Customers>> {
    return this.http.get<Array<Customers>>(this.basicUrl)
  }

}
