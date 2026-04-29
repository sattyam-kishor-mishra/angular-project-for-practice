import { Component } from '@angular/core';

@Component({
  selector: 'app-promisescomponent',
  imports: [],
  templateUrl: './promisescomponent.html',
  styleUrl: './promisescomponent.css',
})
export class Promisescomponent {
  status = 'PromisesButton';
  isOnline = false;
  myPromise: any;

  ngOnInit(): void {
    this.getStatus();
    //this.handleClick();
    this.myPromise.then((res:boolean)=>{
      console.log('Promise resolved with value:', res);
      this.handleClick();
    },
    (err:any)=>{
      console.log('Promise rejected with error:', err);
    });
  };

  getStatus() {
    console.log('GetStatus called');
    this.myPromise = new Promise<boolean>((resolve, reject) => {
      setTimeout(() => {
        console.log('Received status value from server');
        // this.isOnline = true;
        // resolve(this.isOnline);
        reject('Failed to fetch status from server');
      }, 3000)
    });
  }

  handleClick() {
    console.log('handleClick called');
    if (this.isOnline) {
      this.status = 'Online';
    } else {
      this.status = 'Offline';
    }
  }

}
