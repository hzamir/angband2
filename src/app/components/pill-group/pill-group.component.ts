import { Component } from '@angular/core';

@Component({
  selector: 'app-pill-group',
  standalone: true,
  template: `
    <div class="pill-group">
      @for (item of [
        { title: 'Explore the Docs', link: 'https://angular.dev' },
        { title: 'Learn with Tutorials', link: 'https://angular.dev/tutorials' },
        { title: 'CLI Docs', link: 'https://angular.dev/tools/cli' },
        { title: 'Angular Language Service', link: 'https://angular.dev/tools/language-service' },
        { title: 'Angular DevTools', link: 'https://angular.dev/tools/devtools' },
      ]; track item.title) {
        <a
          class="pill"
          [href]="item.link"
          target="_blank"
          rel="noopener"
        >
          <span>{{ item.title }}</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            height="14"
            viewBox="0 -960 960 960"
            width="14"
            fill="currentColor"
          >
            <path
              d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h280v80H200v560h560v-280h80v280q0 33-23.5 56.5T760-120H200Zm188-212-56-56 372-372H560v-80h280v280h-80v-144L388-332Z"
            />
          </svg>
        </a>
      }
    </div>
  `,
  styles: [
    `
    .pill-group {
      display: flex;
      flex-direction: column;
      align-items: start;
      flex-wrap: wrap;
      gap: 1.25rem;
    }

    .pill {
      display: flex;
      align-items: center;
      --pill-accent: var(--bright-blue);
      background: color-mix(in srgb, var(--pill-accent) 5%, transparent);
      color: var(--pill-accent);
      padding-inline: 0.75rem;
      padding-block: 0.375rem;
      border-radius: 2.75rem;
      border: 0;
      transition: background 0.3s ease;
      font-family: var(--inter-font);
      font-size: 0.875rem;
      font-style: normal;
      font-weight: 500;
      line-height: 1.4rem;
      letter-spacing: -0.00875rem;
      text-decoration: none;
    }

    .pill:hover {
      background: color-mix(in srgb, var(--pill-accent) 15%, transparent);
    }

    .pill-group .pill:nth-child(6n + 1) {
      --pill-accent: var(--bright-blue);
    }
    .pill-group .pill:nth-child(6n + 2) {
      --pill-accent: var(--french-violet);
    }
    .pill-group .pill:nth-child(6n + 3),
    .pill-group .pill:nth-child(6n + 4),
    .pill-group .pill:nth-child(6n + 5) {
      --pill-accent: var(--hot-red);
    }

    .pill-group svg {
      margin-inline-start: 0.25rem;
    }
    `
  ]
})
export class PillGroupComponent {}


