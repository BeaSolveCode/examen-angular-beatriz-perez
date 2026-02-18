import { Routes } from '@angular/router';
import { Home } from './pages/home/home'; 
import { NewComponent } from './pages/new/new'; 

export const routes: Routes = [
  { path: 'home', component: Home },
  { path: 'new', component: NewComponent },
  { path: '', redirectTo: 'home', pathMatch: 'full' }
];