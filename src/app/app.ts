import { Component, signal } from '@angular/core';
import { PannelComponent } from './pannel/pannel';
import { Hostbindingexample } from './hostbindingexample/hostbindingexample';
import { CustomDirectiveExample } from './custom-directive-example';
import { CommonModule } from '@angular/common';
import { Promisescomponent } from './promisescomponent/promisescomponent';
import { Observablecomponent } from './observablecomponent/observablecomponent';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CustomDirectiveExample, Promisescomponent, Observablecomponent, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})      
export class App {
  protected readonly title = signal('angular-project-for-practice');
  counter: number = 28;
  isClicked = false;
  changeCounter() {
    this.counter = this.counter + Math.random();
  }

  onclick() {
    this.isClicked = true;
  }

}
