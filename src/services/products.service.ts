import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { Products } from '../classes/products';

@Injectable({
  providedIn: 'root'
})

export class ProductsService {

  constructor(public http: HttpClient) { }

  basicUrl: string = "https://localhost:7233/api/Product/"

  currentP: Products = new Products("", 0, 0, "", 0, 0, new Date(), "", "")
  allP: Array<Products> = new Array<Products>()

  getBasic(): Observable<Array<Products>> {
    return this.http.get<Array<Products>>(this.basicUrl)
  }

  filter(min?: number, max?: number, comp?: string, cat?: string): Observable<Array<Products>> {

    let params = new HttpParams();

    if (min != undefined && min !== null) {
      params = params.set('minPrice', min.toString());
    }
    if (max != undefined && max !== null) {
      params = params.set('maxEqPrice', max.toString());
    }
    if (comp) {
      params = params.set('compName', comp);
    }
    if (cat) {
      params = params.set('catName', cat);
    }

    return this.http.get<Array<Products>>(this.basicUrl + 'filter', { params });
  }


}

