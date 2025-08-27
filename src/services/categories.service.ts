import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Categories } from '../classes/categories';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class CategoriesService {

  constructor(public http: HttpClient) { }

  basicUrl: string = "https://localhost:7233/api/Category/"

  // פונקציה לקבלת כל הקטגוריות
  getAll(): Observable<Array<Categories>> {
    return this.http.get<Array<Categories>>(this.basicUrl)
  }
}
