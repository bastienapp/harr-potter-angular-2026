import { Routes } from '@angular/router';
import { CharacterListComponent } from './characters/character-list/character-list.component';
import { CharacterDetailsComponent } from './characters/character-details/character-details.component';

export const routes: Routes = [
  {
    path: '',
    component: CharacterListComponent
  },
  {
    path: 'character',
    component: CharacterDetailsComponent
  },
];
