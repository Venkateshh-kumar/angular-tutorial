import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-tutorail');
  name: string = 'venky bro';
  count: any = signal(0);

  clickthis(event: Event) {
    // alert("mani monarchy");
    this.count++;
    console.log(this.count, event, 'aaaaaaa');
  }

  setToZero(event: Event) {
    this.count = 0;
  }
}
