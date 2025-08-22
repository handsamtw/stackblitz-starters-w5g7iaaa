
import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PokemonResponse } from '../pokemon.interface';
@Component({
  selector: 'app-pokemon-card',
  imports: [CommonModule],
  templateUrl: './pokemon-card.html',
  styleUrl: './pokemon-card.css'
})
export class PokemonCard {

  pokemon = input.required<PokemonResponse>();

  selected = output<PokemonResponse>();

  onSelect() {
    this.selected.emit(this.pokemon()); // emit current selected Pokemon
  }

  spriteUrl(p: PokemonResponse): string {
    const other: any = p.sprites?.other ?? {};
    const dream = other['dream_world']?.front_default as string | undefined;
    const official = other['official-artwork']?.front_default as string | undefined;
    return dream || official || p.sprites?.front_default || '';
  }
}
