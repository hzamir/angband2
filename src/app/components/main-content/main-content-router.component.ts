import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HelloComponent } from '../hello/hello.component';
import { PillGroupComponent } from '../pill-group/pill-group.component';
import { SocialLinkComponent } from '../social-link/social-link.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-content-router',
  standalone: true,
  imports: [CommonModule, HelloComponent, PillGroupComponent, SocialLinkComponent],
  template: `
    <main class="main">
      <div class="content">
        <div class="left-side">
          <img class="angular-logo" src="/assets/icons/angular-logo.svg" alt="Angular" />
          
          <!-- Hello Route -->
          <div [ngClass]="{'hidden': currentRoute !== 'hello' && currentRoute !== ''}" class="route-content hello-route">
            <app-hello [title]="title"/>
          </div>
          
          <!-- Help Route -->
          <div [ngClass]="{'hidden': currentRoute !== 'help'}" class="route-content help-route">
            <h1>Help</h1>
          </div>
          
          <!-- Other Route -->
          <div [ngClass]="{'hidden': currentRoute !== 'other'}" class="route-content other-route">
            <h1>Other</h1>
          </div>
        </div>
        
        <div class="divider" role="separator" aria-label="Divider"></div>
        
        <div class="right-side">
          <app-pill-group/>
          <div class="social-links">
            <app-social-link href="https://github.com/angular/angular" ariaLabel="Github" svgPath="assets/icons/github.svg"/>
            <app-social-link href="https://twitter.com/angular" ariaLabel="Twitter" svgPath="assets/icons/twitter.svg"/>
            <app-social-link href="https://www.youtube.com/channel/UCbn1OgGei-DV7aSRo_HaAiw" ariaLabel="Youtube" svgPath="assets/icons/youtube.svg"/>
          </div>
        </div>
      </div>
    </main>
  `,
  styles: [`
    main {
      width: 100%;
      min-height: 100%;
      display: flex;
      justify-content: center;
      align-items: center;
      padding: 1rem;
      box-sizing: inherit;
      position: relative;
    }

    .angular-logo {
      max-width: 9.2rem;
      margin-bottom: 2rem;
    }

    .content {
      display: flex;
      justify-content: space-around;
      width: 100%;
      max-width: 1200px;
      margin-bottom: 3rem;
      gap: 2rem;
    }

    .left-side {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      max-width: 600px;
      min-width: 400px;
    }

    .right-side {
      flex: 0 0 auto;
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 200px;
    }

    .divider {
      width: 1px;
      background: var(--red-to-pink-to-purple-vertical-gradient);
      margin-inline: 0.5rem;
      flex-shrink: 0;
    }

    .social-links {
      display: flex;
      align-items: center;
      gap: 0.73rem;
      margin-top: 1.5rem;
    }

    .social-links path {
      transition: fill 0.3s ease;
      fill: var(--gray-400);
    }

    .social-links a:hover svg path {
      fill: var(--gray-900);
    }

    .hidden {
      display: none !important;
    }

    .route-content {
      padding: 2rem;
      border-radius: 12px;
      text-align: center;
      min-height: 300px;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      width: 100%;
      max-width: 500px;
    }

    .hello-route {
      background-color: #e8f4fd; /* Light blue pastel */
      border: 2px solid #b3d9f2;
    }

    .help-route {
      background-color: #f0f8e8; /* Light green pastel */
      border: 2px solid #c8e6c9;
    }

    .other-route {
      background-color: #fdf2e8; /* Light orange pastel */
      border: 2px solid #ffcc80;
    }

    .route-content h1 {
      margin-bottom: 1rem;
      color: var(--gray-900);
      font-size: 2.5rem;
    }

    .route-content p {
      color: var(--gray-700);
      font-size: 1.1rem;
      line-height: 1.6;
      max-width: 400px;
    }

    @media screen and (max-width: 650px) {
      .content {
        flex-direction: column;
        width: max-content;
        gap: 1rem;
      }

      .left-side {
        max-width: 100%;
        min-width: auto;
      }

      .right-side {
        min-width: auto;
      }

      .divider {
        height: 1px;
        width: 100%;
        background: var(--red-to-pink-to-purple-horizontal-gradient);
        margin-block: 1.5rem;
      }

      .route-content {
        min-height: 200px;
        padding: 1.5rem;
      }
    }
  `]
})
export class MainContentRouterComponent implements OnInit {
  currentRoute: string = '';
  title = 'angband2';

  constructor(
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    // Listen to route changes
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.urlAfterRedirects.substring(1); // Remove leading slash
      if (this.currentRoute === '') this.currentRoute = 'hello';
    });

    // Set initial route
    this.currentRoute = this.router.url.substring(1) || 'hello';
  }
}
