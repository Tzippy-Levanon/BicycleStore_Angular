import { Component } from '@angular/core';
import { ButtonComponent } from '../button/button.component';
import { Router } from '@angular/router';
import swal from 'sweetalert';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [ButtonComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {
  constructor(public r: Router) { }

  products() {
    this.r.navigate(['Products'])
  }

  send() {
    swal("successfully", "The message was sent successfully.", "success")
  }

}
