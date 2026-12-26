import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-child',
  templateUrl: './child.html',
  styleUrl: './child.css'
})
export class Child {
  @Input() employee = { name: '', role: '' };
  @Output() notify = new EventEmitter<string>();

  send() {
    this.notify.emit(this.employee.name + ' says hello!');
  }
}
