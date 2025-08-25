import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component';

// Use modern ag-grid v34 theming - only import the theme, not the base CSS
import 'ag-grid-community/styles/ag-theme-alpine.css';

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));
