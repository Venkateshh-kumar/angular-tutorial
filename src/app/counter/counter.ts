import { Component, computed, effect, signal } from '@angular/core';

@Component({
  selector: 'app-counter',
  imports: [],
  templateUrl: './counter.html',
  styleUrl: './counter.css',
})
export class Counter {
  count = signal(0);

  constructor() {
    effect(() => {
      console.log(this.count()); //on every event effect callback is getting called because the dependent signal has chnaged
    });
  }
  increment() {
    this.count.update((c) => c + 1);
  }
  decrement() {
    if (this.count() > 0) {
      this.count.update((c) => c - 1);
    }
  }
  reset() {
    this.count.set(0);
  }

  numbers = signal<number[]>([10, 20, 30, 40, 50]);
  directUpdate() {
    this.numbers.update((arr) => arr.map((num) => num * 2));
  }
  addNumber() {
    this.numbers.update((arr) => [...arr, 60, 70]);
  }
  doubleUpdate = computed<number[]>(() => this.numbers().map((num) => num * 2));

  firstName = signal<string>('Venkatesh');
  lastName = signal<string>('Kumar');

  fullName = computed<string>(() => `${this.firstName()} ${this.lastName()}`);

  // Two way binding
  showText = signal('');

  user = signal<{ fname: string; age: number }>({ fname: 'venky', age: 25 });
  updateName(value:string){
    this.user.update(user =>({...user, fname: value }) )
  }

  updateAge(){
    this.user.update(user=>({...user, age: user.age+1}))
  }
}
