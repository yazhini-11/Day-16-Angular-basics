import { Component } from '@angular/core';
import { Child } from '../child/child';

@Component({
  selector: 'app-parent',
  imports: [Child],
  templateUrl: './parent.html',
  styleUrl: './parent.css'
})
export class Parent {
  employee = { name: 'Emp1', role: 'Developer' };
  message = 'No message yet';

  receive(text: string) {
    this.message = text;
  }
}
