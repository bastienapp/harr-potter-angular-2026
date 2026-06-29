import { Component, inject, signal } from '@angular/core';
import { CharacterCardComponent } from '../character-card/character-card.component';
import { ApiCharactersService, Character } from '../api-characters.service';



@Component({
  selector: 'app-character-list',
  imports: [CharacterCardComponent],
  templateUrl: './character-list.component.html',
  styleUrl: './character-list.component.css',
})
export class CharacterListComponent {
  apiCharacterService = inject(ApiCharactersService);

  // signal : permet de mettre à jour l'afficahge en cas de changement
  characterList = signal([] as Character[]);

  constructor() {
    // possiblement sur angular 17 : il y aura des injections de dépendance
    // sinon, angular déconseille de faire des choses dans le constructeur
  }

  ngOnInit() {
    // à la création visuelle du composant (montage de composant)
    this.apiCharacterService.loadAllCharacters()
      .subscribe((result) => this.characterList.set(result));
  }
}
