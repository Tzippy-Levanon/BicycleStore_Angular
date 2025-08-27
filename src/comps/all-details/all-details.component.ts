import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Products } from '../../classes/products';
import { ProductsService } from '../../services/products.service';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ShoppingsService } from '../../services/shoppings.service';
import { ButtonComponent } from '../button/button.component';
import { Location } from '@angular/common';

@Component({
  selector: 'app-all-details',
  standalone: true,
  imports: [CurrencyPipe, ButtonComponent, DatePipe],
  templateUrl: './all-details.component.html',
  styleUrl: './all-details.component.css'
})

// קומפוננטה להצגת כל פרטי המוצר
export class AllDetailsComponent {

  constructor(public ps: ProductsService, public ar: ActivatedRoute, public payS: ShoppingsService, public l: Location) {

    ar.params.subscribe(data => {
      this.Pid = data['idP'];
      let p = ps.allP.find(x => x.ProdId == this.Pid)
      if (p)
        this.currentP = p;
      else
        alert("wrong address")
    })
  }

  // סגירה וחזרה אחורה
  close() {
    this.l.back()
  }

  Pid: number = 0
  currentP: Products = new Products("", NaN, NaN, "", NaN, NaN, new Date(), "", "")
}