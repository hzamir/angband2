import { Component } from '@angular/core';

@Component({
  selector: 'app-congrats',
  standalone: true,
  template: `<p>Congratulations! Your app is running. 🎉</p>`,
  styles: [
    `
    p {
      margin: 0;
      color: var(--gray-700);
      margin-top: 1.5rem;
    }
    `
  ]
})
export class CongratsComponent {}


