import { Routes } from '@angular/router';
import { HelloComponent } from './components/hello/hello.component';
import { HelpComponent } from './components/help/help.component';
import { OtherComponent } from './components/other/other.component';
import { ShapeRoutesComponent } from './components/shape-routes/shape-routes.component';
import { MainContentRouterComponent } from './components/main-content/main-content-router.component';

export const routes: Routes = [
  { path: '',          component: MainContentRouterComponent },
  { path: 'hello', component: MainContentRouterComponent },
  { path: 'help',  component: MainContentRouterComponent },
  { path: 'other', component: MainContentRouterComponent },
  {
    path: 'shape',
    component: ShapeRoutesComponent,
    data: {
      storeRoute: true
    }
  },
  { path: '**', redirectTo: '' }
];
