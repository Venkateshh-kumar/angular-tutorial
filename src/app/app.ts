import { Component, signal, WritableSignal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Login } from './login/login';
import { Counter } from './counter/counter';

@Component({
  selector: 'app-root',
  imports: [Login, Counter],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('angular-tutorail');
  name: string = 'venky bro';
  count: number = 0;
  isAdmin = true;
  myName: WritableSignal<string> = signal<string>('Venkatesh KUmar');
  clickthis(event: Event) {
    // alert("mani monarchy");
    this.count++;
    console.log(this.count, event, 'aaaaaaa');
  }

  setToZero(event: Event) {
    this.count = 0;
  }
}
