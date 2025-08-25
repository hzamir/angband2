import { Routes } from '@angular/router';
import { HelloComponent } from './components/hello/hello.component';
import { HelpComponent } from './components/help/help.component';
import { OtherComponent } from './components/other/other.component';
import { ShapeRoutesComponent } from './components/shape-routes/shape-routes.component';
import { GridRoutesComponent } from './components/grid-routes/grid-routes.component';
import { MainOutletComponent } from './components/main-content/main-outlet.component';

export const routes: Routes = [
  { path: '',          component: MainOutletComponent },
  { path: 'hello', component: MainOutletComponent },
  { path: 'help',  component: MainOutletComponent },
  { path: 'other', component: MainOutletComponent },
  {
    path: 'shape',
    component: ShapeRoutesComponent,
    data: {
      storeRoute: true
    }
  },
  {
    path: 'grid',
    component: GridRoutesComponent,
    data: {
      storeRoute: true
    }
  },
  { path: '**', redirectTo: '' }
];
