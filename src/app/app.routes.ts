import { Routes } from '@angular/router';
import { HelloComponent } from './components/hello/hello.component';
import { HelpComponent } from './components/help/help.component';
import { OtherComponent } from './components/other/other.component';

export const routes: Routes = [
  { path: '', component: HelloComponent },
  { path: 'hello', component: HelloComponent },
  { path: 'help', component: HelpComponent },
  { path: 'other', component: OtherComponent },
  { path: '**', redirectTo: '' }
];
