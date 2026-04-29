import { Component } from '@angular/core';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-observablecomponent',
  imports: [],
  templateUrl: './observablecomponent.html',
  styleUrl: './observablecomponent.css',
})
export class Observablecomponent {

  data: number[] = [];
  count = 0;
  myObservable: any;
  constructior() { }

  ngOnInit(): void {
    this.myObservable = new Observable<number[]>((observable) => {
      setInterval(() => {
        this.count++;
        if(this.count < 5) {
          this.data.push(this.count);
        }else {
          observable.complete();
        }        
      }, 1000);
    });

  }

  getData() {
    this.myObservable.subscribe(
      (res: number[]) => {console.log(res);},
      (err: any) => {console.log(err);},
      ()=> {console.log('Observable completed');}
    );
    console.log(this.data);
  }
}
