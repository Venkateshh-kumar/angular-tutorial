import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  //beginner version
  actionValue = 0;
  city: string = '';
  emaill: string = '';
  age: number = 0;
  add() {
    this.actionValue++;
  }

  subtract() {
    if (this.actionValue > 0) this.actionValue--;
  }
  reset() {
    this.actionValue = 0;
  }

  //Advance Version
  // handle only with one function

  handleAction(action: string) {
    if (action == 'plus') {
      this.actionValue++;
    } else if (action == 'subtract') {
      if (this.actionValue > 0) {
        this.actionValue--;
      }
    } else {
      this.actionValue = 0;
    }
  }

  // Set & Get through input box

  name: string = '';
  updateName(value: any) {
    this.name = value;
  }

  //through reference variable
  getEmail(value: string) {
    this.emaill = value;
  }

  //@for loop
  items = ['apple','ball','cat','dog']

  //@for loop for object structure
  users = [
    {
      id:101,
      name: 'Alok'
    },
    {
      id:102,
      name: 'Mani'
    },
    {
      id:103,
      name: 'Ravi'
    },
  ]

  removeItem(index:number){
    this.users.splice(index,1)
  }



  numbers = [1,2,3,4,5,6,7,8,9,10]
}
