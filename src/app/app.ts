import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css',
  host: {
    class: "grid grid-cols-1 grid-rows-[min-content_1fr] justify-items-center-safe h-full pt-12 box-border"
  }
})
export class App {
  protected readonly title = signal('angular-v21-template');
}
