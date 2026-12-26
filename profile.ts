import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [FormsModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile {
  name = 'Emp1';
  role = 'Developer';
  department = 'IT';
  likes = 0;
  private blue = this.avatar('#1e40af');
  private black = this.avatar('#000000');
  imageUrl = this.blue;

  changeImage() {
    this.imageUrl = this.imageUrl === this.blue ? this.black : this.blue;
  }

  addLike() {
    this.likes++;
  }

  private avatar(color: string) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120">
      <rect width="120" height="120" fill="${color}"/>
      <circle cx="60" cy="45" r="22" fill="white"/>
      <ellipse cx="60" cy="105" rx="38" ry="30" fill="white"/></svg>`;
    return 'data:image/svg+xml,' + encodeURIComponent(svg);
  }
}
