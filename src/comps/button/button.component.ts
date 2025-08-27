import { Component, Input, Output } from '@angular/core';
import { EventEmitter } from '@angular/core';
import { ChangeStyleDirective } from '../../directives/change-style.directive';

@Component({
  selector: 'app-button',
  standalone: true,
  imports: [ChangeStyleDirective],
  templateUrl: './button.component.html',
  styleUrl: './button.component.css'
})

//- כפתורים עם שימוש ב
export class ButtonComponent {
  
  @Input() btnValue: string = ""
  @Input() btnIcon: string = ""
  @Input() disabled: boolean = false;
  @Input() id: any = ""
  @Output() fromB = new EventEmitter()

  btn() {
    if (!this.disabled)
      this.fromB.emit(this.id)
  }
}