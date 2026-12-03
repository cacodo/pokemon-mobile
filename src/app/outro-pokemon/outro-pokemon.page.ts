import { Component } from '@angular/core';
import { Pokemon } from '../models/pokemon';
import { PokemonService } from '../services/pokemon.service';

@Component({
  selector: 'app-outro-pokemon',
  templateUrl: './outro-pokemon.page.html',
  styleUrl: './outro-pokemon.page.scss',
  standalone: false,
})
export class OutroPokemonPage {
  pokemon: Pokemon | null = null;
  carregando = false;
  erro: string | null = null;

  constructor(private pokemonService: PokemonService) {}

  buscarOutroPokemon(): void {
    this.carregando = true;
    this.erro = null;

    this.pokemonService.buscarAleatorio().subscribe({
      next: res => {
        this.pokemon = res;
        this.carregando = false;
      },
      error: () => {
        this.pokemon = null;
        this.erro = 'Não foi possível buscar o Pokémon. Verifique sua conexão e tente novamente.';
        this.carregando = false;
      },
    });
  }
}
