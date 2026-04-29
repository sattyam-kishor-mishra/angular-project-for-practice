import { Component, EventEmitter, Output } from '@angular/core';

@Component({
  standalone: true,
  selector: 'app-pannel-child',
  imports: [],
  templateUrl: './pannel-child.html',
  styleUrl: './pannel-child.css',
})
export class PannelChild {
  @Output() childEvent = new EventEmitter<string>();

  sendDataToParent() {
    this.childEvent.emit('Data from child component');
  }
}
