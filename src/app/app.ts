import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  template: `
    <main>
      <h1>Hello, World!</h1>
      <p>Edit <code>src/app/app.ts</code> and save. This page updates by itself.</p>
      <button (click)="count.set(count() + 1)">Clicked {{ count() }} times</button>
    </main>
    <router-outlet />
  `,
})
export class App {
  protected readonly count = signal(0);
}
