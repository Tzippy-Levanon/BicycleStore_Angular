import { Directive, ElementRef, HostListener } from '@angular/core';

@Directive({
  selector: '[appChangeStyle]',
  standalone: true
})

export class ChangeStyleDirective {

  constructor(public er: ElementRef) {
    // שמירת צבע הרקע וצבע המסגרת המקוריים
    this.originalColor = this.er.nativeElement.style.color;
    this.originalBackgroundColor = this.er.nativeElement.style.backgroundColor;
  }
  
  originalColor: string | null = '';
  originalBackgroundColor: string | null = '';

  styleElement: ElementRef | undefined

  @HostListener('mouseover')
  color() {
    this.er!.nativeElement.style.color = '#ffcc00';
    this.er!.nativeElement.style.backgroundColor = '#333';
  }

  @HostListener('mouseleave')
  color1() {
    this.er!.nativeElement.style.color = this.originalColor;
    this.er!.nativeElement.style.backgroundColor = this.originalBackgroundColor;
  }
}