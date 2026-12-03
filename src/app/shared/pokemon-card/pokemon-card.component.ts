import { Component, Input } from '@angular/core';
import { Pokemon } from '../../models/pokemon';
import { PokemonService } from '../../services/pokemon.service';

@Component({
  selector: 'app-pokemon-card',
  templateUrl: './pokemon-card.component.html',
  styleUrl: './pokemon-card.component.scss',
  standalone: false,
})
export class PokemonCardComponent {
  @Input({ required: true }) pokemon!: Pokemon;

  constructor(private pokemonService: PokemonService) {}

  get pesoKg(): number {
    return this.pokemonService.converterPesoParaKg(this.pokemon.weight);
  }
}
