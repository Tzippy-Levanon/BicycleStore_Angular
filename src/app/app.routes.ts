import { Routes } from '@angular/router';
import { ProductsComponent } from '../comps/products/products.component';
import { CartComponent } from '../comps/cart/cart.component';
import { HomeComponent } from '../comps/home/home.component';
import { ErrorComponent } from '../comps/error/error.component';
import { AllDetailsComponent } from '../comps/all-details/all-details.component';
import { PaymentComponent } from '../comps/payment/payment.component';
import { LogInComponent } from '../comps/log-in/log-in.component';

export const routes: Routes = [
    { path: 'Products', component: ProductsComponent },
    { path: 'All/:idP', component: AllDetailsComponent },
    { path: 'Cart', component: CartComponent },
    { path: 'LogIn', component: LogInComponent },
    { path: 'Home', component: HomeComponent },
    { path: 'Payments', component: PaymentComponent },
    { path: '', component: HomeComponent },
    { path: '**', component: ErrorComponent }
];