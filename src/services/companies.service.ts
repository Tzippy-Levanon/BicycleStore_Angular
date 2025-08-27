import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Companies } from '../classes/companies';

@Injectable({
  providedIn: 'root'
})
export class CompaniesService {

  constructor(public http: HttpClient) { }

  basicUrl: string = "https://localhost:7233/api/Company/"

  // פונקציה לקבלת כל החברות
  getAll(): Observable<Array<Companies>> {
    return this.http.get<Array<Companies>>(this.basicUrl)
  }
}
