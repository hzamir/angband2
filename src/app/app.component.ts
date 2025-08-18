import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HelloComponent } from './components/hello/hello.component';
import { CongratsComponent } from './components/congrats/congrats.component';
import { PillGroupComponent } from './components/pill-group/pill-group.component';
import { SocialLinkComponent } from './components/social-link/social-link.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    RouterOutlet,
    HelloComponent,
    CongratsComponent,
    PillGroupComponent,
    SocialLinkComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angband2';
}
