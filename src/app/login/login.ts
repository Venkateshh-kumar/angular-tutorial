import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-login',
  imports: [],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  title = signal('login page');
  abc = '';
  isDisable: boolean = true;

  showMessage(event: Event) {
    console.log(event, 'eeeeeeeee');
    const input = event?.target as HTMLInputElement;
    console.log(input.value);
  }

  userName = '';
  showText(value: string) {
    this.userName = value;
  }
submittedText='';
  handleSubmit(e: Event, input: HTMLInputElement) {
    e.preventDefault();
    console.log("Form Submitted");
    this.submittedText = input.value;
  }
}
