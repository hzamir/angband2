import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-social-link',
  standalone: true,
  template: `
    <a
      [href]="href"
      [attr.aria-label]="ariaLabel"
      target="_blank"
      rel="noopener"
    >
      <ng-content></ng-content>
    </a>
  `,
  styles: [
    `
    a {
      display: inline-flex;
      align-items: center;
    }
    a svg path {
      transition: fill 0.3s ease;
      fill: var(--gray-400);
    }
    a:hover svg path {
      fill: var(--gray-900);
    }
    `
  ]
})
export class SocialLinkComponent {
  @Input() href = '';
  @Input() ariaLabel = '';
}


