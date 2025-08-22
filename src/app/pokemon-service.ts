import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { PokemonResponse } from './pokemon/pokemon.interface';

export type StarterName = 'bulbasaur' | 'squirtle' | 'charmander';

export const STARTER_POKEMON: StarterName[] = ['bulbasaur', 'squirtle', 'charmander'];

@Injectable({
  providedIn: 'root'
})
export class PokemonService {
  private http = inject(HttpClient);
  private readonly apiBase = 'https://pokeapi.co/api/v2/pokemon/';

  getPokemon(name: StarterName): Observable<PokemonResponse> {
    return this.http.get<PokemonResponse>(`${this.apiBase}${name}`);
  }

  getStarters(): Observable<PokemonResponse[]> {
    return forkJoin([
      this.getPokemon('bulbasaur'),
      this.getPokemon('squirtle'),
      this.getPokemon('charmander')
    ]);
  }
}
