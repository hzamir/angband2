import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { filter } from 'rxjs/operators';
import { HelloComponent } from '../hello/hello.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-main-outlet',
  standalone: true,
  imports: [CommonModule, HelloComponent],
  template: `
    <div class="main-outlet">
      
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
  `,
  styles: [`
    .main-outlet {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      min-height: 400px;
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
      height: 100%;
      min-height: 400px;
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

    @media screen and (max-width: 650px) {
      .main-outlet {
        min-height: 300px;
      }

      .route-content {
        min-height: 200px;
        padding: 1.5rem;
      }
    }
  `]
})
export class MainOutletComponent implements OnInit {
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
