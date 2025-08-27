import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { ProductsComponent } from '../comps/products/products.component';
import { LogInComponent } from '../comps/log-in/log-in.component';
import { ShoppingsService } from '../services/shoppings.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, ProductsComponent,LogInComponent, RouterLink, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {

  constructor(public ss:ShoppingsService){}

  title = 'Project';
}
