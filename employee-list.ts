import { Component } from '@angular/core';
import { NgClass, NgStyle, NgIf, NgFor } from '@angular/common';

@Component({
  selector: 'app-employee-list',
  imports: [NgClass, NgStyle, NgIf, NgFor],
  templateUrl: './employee-list.html',
  styleUrl: './employee-list.css'
})
export class EmployeeList {
  showDetails = true;
  employees = [
    { id: 1, name: 'Priya', department: 'IT', status: 'Active' },
    { id: 2, name: 'Arun', department: 'HR', status: 'On Leave' },
    { id: 3, name: 'Meena', department: 'Sales', status: 'Inactive' }
  ];
}
