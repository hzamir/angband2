import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { PillGroupComponent } from './components/pill-group/pill-group.component';
import { SocialLinkComponent } from './components/social-link/social-link.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    SidebarComponent,
    PillGroupComponent,
    SocialLinkComponent
  ],
  templateUrl: './app.component.html'
})
export class AppComponent {
  title = 'angband2';
}
