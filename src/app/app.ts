import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('employee-management');
  message = signal('Welcome! Click Get Started to continue.');
  getStarted(){
    this.message.set('Great! Let us start managing employees.');
  }
}
