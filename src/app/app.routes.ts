import { Routes } from '@angular/router';
import { Home } from './core/home/home';
import { ConferenceListe } from './core/conference-liste/conference-liste';
import { ConfrenceList } from './core/confrence-list/confrence-list';
import { ConferenceDetails } from './core/conference-details/conference-details';
import { NotFound } from './core/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'conferences', component: ConferenceListe },
  { path: 'favoris', component: ConfrenceList },
  { path: 'conferences/:id', component: ConferenceDetails },
  { path: '**', component: NotFound },
];
