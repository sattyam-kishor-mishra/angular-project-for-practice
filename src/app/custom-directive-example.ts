import { Directive, ElementRef, Input } from '@angular/core';

@Directive({
  selector: '[appCustomDirectiveExample]',
  standalone: true,
  host: {
    '(click)': 'applyLogic()'
  }
})
export class CustomDirectiveExample {

  private el: ElementRef | undefined

  @Input() number = 0;
  @Input() divisibleBy = 1;

  constructor(el: ElementRef) {
    this.el = el;
   }

  applyLogic() {
    if (this.number % this.divisibleBy === 0) {
      this.el!.nativeElement.style.color = 'green';
    } else {
      this.el!.nativeElement.style.color = 'red';
    }
  }

}
