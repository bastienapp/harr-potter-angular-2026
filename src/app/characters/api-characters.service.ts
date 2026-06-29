import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

export interface Character {
  id: string;
  name: string;
  house: string;
  species: string;
}

@Injectable({
  providedIn: 'root',
})
export class ApiCharactersService {
  httpClient = inject(HttpClient);

  loadAllCharacters() {
    // HttpClient surcouche de fetch
    return this.httpClient.get<Character[]>('https://hp-api.onrender.com/api/characters');
  }

  loadCharacterById(id: string) {
    //
  }

  loadCharactersByHouse(house: string) {
    //
  }
}
