import { Component, OnInit } from '@angular/core';
import { Products } from '../../classes/products';
import { ProductsService } from '../../services/products.service';
import { Router, RouterOutlet } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { Companies } from '../../classes/companies';
import { Categories } from '../../classes/categories';
import { CompaniesService } from '../../services/companies.service';
import { CategoriesService } from '../../services/categories.service';
import { ButtonComponent } from '../button/button.component';
import { CurrencyPipe, NgClass } from '@angular/common';
import { ShoppingsService } from '../../services/shoppings.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [RouterOutlet, FormsModule, ButtonComponent, CurrencyPipe, NgClass],
  templateUrl: './products.component.html',
  styleUrl: './products.component.css'
})

// קומפוננטה לכל המוצרים
export class ProductsComponent implements OnInit {

  constructor(public ps: ProductsService, public comps: CompaniesService, public cats: CategoriesService, public pays: ShoppingsService, public r: Router) { }

  ngOnInit(): void {
    this.getBasic()
    this.getAllCat()
    this.getAllComp()
  }

  allComp: Array<Companies> = new Array<Companies>()
  allCat: Array<Categories> = new Array<Categories>()
  max: number = Math.min()
  max1: number = Math.min()
  min: number = Math.max()
  min1: number = Math.max()
  cat: string = ""
  comp: string = ""

  // קבלה בסיסית של המוצרים
  getBasic() {
    this.ps.getBasic().subscribe(
      data => {
        this.ps.allP = data
        console.log(this.ps.allP);
      },
      err => console.log("error: " + err.message)

    )
  }

  // קבלת כל החברות
  getAllComp() {
    this.comps.getAll().subscribe(
      data => {
        this.allComp = data
        console.log(this.allComp[0].CompanyId);

      },
      err => console.log("error: " + err.message)
    )
  }

  // קבלת כל הקטגוריות
  getAllCat() {
    this.cats.getAll().subscribe(
      data => {
        this.allCat = data
        console.log(this.allCat);

      },
      err => console.log("error: " + err.message)

    )
  }

  // קבלת המוצרים לאחר סינון
  filter() {
    this.ps.filter(this.min, this.max, this.comp, this.cat).subscribe(
      data => {
        this.ps.allP = data
        console.log(this.min, this.max, this.comp, this.cat);

      },
      err => console.log("error: " + err.message)

    )
  }

  // קבלת המוצרים לאחר מיון
  sort(sortBy: string) {
    if (sortBy == "minPrice")
      this.ps.allP.sort((a: Products, b: Products) => a.Price - b.Price)
    else if (sortBy == "maxPrice")
      this.ps.allP.sort((a: Products, b: Products) => b.Price - a.Price)
    else if (sortBy == "lastDateUpdate")
      // this.ps.allP.sort((a: Products, b: Products) => a.LastDateUpdate.getFullYear() - b.LastDateUpdate.getFullYear())
      this.ps.allP.sort((a: Products, b: Products) => {
        return new Date(b.LastDateUpdate).getTime() - new Date(a.LastDateUpdate).getTime()
      })

  }

  // כל פרטי המוצר
  allDetails(p: Products) {
    this.r.navigate(['All/' + p.ProdId])
  }
}
