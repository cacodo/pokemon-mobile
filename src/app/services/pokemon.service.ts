import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Pokemon } from '../models/pokemon';

export const ID_MINIMO = 1;
export const ID_MAXIMO = 100;

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2/pokemon';

  constructor(private http: HttpClient) {}

  sortearId(): number {
    return Math.floor(Math.random() * (ID_MAXIMO - ID_MINIMO + 1)) + ID_MINIMO;
  }

  buscarPorId(id: number): Observable<Pokemon> {
    return this.http.get<Pokemon>(`${this.baseUrl}/${id}`);
  }

  buscarAleatorio(): Observable<Pokemon> {
    return this.buscarPorId(this.sortearId());
  }

  converterPesoParaKg(pesoEmHectogramas: number): number {
    return pesoEmHectogramas / 10;
  }
}
