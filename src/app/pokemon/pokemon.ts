import { Component, OnInit, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonService } from '../pokemon-service';
import { PokemonResponse } from './pokemon.interface';
import { PokemonCard} from './pokemon-card/pokemon-card';

@Component({
  selector: 'app-pokemon',
  standalone: true,
  imports: [CommonModule, PokemonCard],
  templateUrl: './pokemon.html',
  styleUrls: ['./pokemon.css']
})
export class PokemonComponent implements OnInit {

  private pokemonService = inject(PokemonService);

  // all state
  pokemons = signal<PokemonResponse[]>([]);
  selectedPokemon = signal<PokemonResponse | null>(null);
  loading = signal<boolean>(true);
  error = signal<string | null>(null);

  ngOnInit(): void {

    this.loading.set(true);
    this.pokemonService.getStarters().subscribe({
      next: (res) => {
        // list all three pokemons
        this.pokemons.set(res);
        this.loading.set(false);
      },
      error: (err) => {
        this.error.set(typeof err === 'string' ? err : 'Failed to load Pokémon.');
        this.loading.set(false);
      }
    });
  }

  
  onCardSelected(pokemon: PokemonResponse) {
    const ok = confirm(`Are you sure you want to choose ${pokemon.name}?`);
    if (!ok) return;

    this.pokemons.set([pokemon]); 
    this.selectedPokemon.set(pokemon);
  }
}

