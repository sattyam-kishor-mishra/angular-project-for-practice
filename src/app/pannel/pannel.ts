import { Component, Input, SimpleChange, ViewEncapsulation } from '@angular/core';
import { PannelChild } from '../pannel-child/pannel-child';

@Component({
  standalone: true,
  selector: 'app-pannel',
  imports: [PannelChild],
  templateUrl: './pannel.html',
  styleUrl: './pannel.css',
  encapsulation: ViewEncapsulation.Emulated
})
export class PannelComponent {
  @Input() count : number = 0;
  recievedDataFromChildstr: string = '';

  constructor() {
    console.log('PannelComponent constructor called with count:', this.count);
  }

  ngOnChanges(changes:SimpleChange) {
    console.log('PannelComponent count changed to', this.count);
    console.log(changes);
  }

  ngOnInit() {
    console.log('PannelComponent initialized with count:', this.count);
    console.log('PannelComponent initialized receiveDataFromChild :', this.recievedDataFromChildstr);
    this.receiveDataFromChild('Initial data from child on init');
  }

  receiveDataFromChild(data: string) {
    this.recievedDataFromChildstr = data;
    console.log('Received data from child:', data);
  }
}
