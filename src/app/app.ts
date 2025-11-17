import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  name: string = 'Aatib Mansuri';
  age: number= 30;
  description: string = 'I am good Devloper';
}
