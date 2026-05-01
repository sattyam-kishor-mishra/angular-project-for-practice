import { Component } from '@angular/core';

@Component({
  selector: 'app-hostbindingexample',
  imports: [],
  templateUrl: './hostbindingexample.html',
  styleUrl: './hostbindingexample.css',
  host: {
    '[class.hovered]': 'isHovered',
    '(mouseenter)': 'onMouseEnter()',
    '(mouseleave)': 'onMouseLeave()'
  }
})
export class Hostbindingexample {
  isHovered: boolean = true;

  onMouseEnter() {
    this.isHovered = true;
  }

   onMouseLeave() {
    this.isHovered = false;
  }
}
