import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { ID_MAXIMO, ID_MINIMO, PokemonService } from './pokemon.service';
import { Pokemon } from '../models/pokemon';

describe('PokemonService', () => {
  let service: PokemonService;
  let http: HttpTestingController;

  const pikachu: Pokemon = {
    id: 25,
    name: 'pikachu',
    weight: 60,
    sprites: { front_default: 'https://exemplo.test/25.png' },
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(PokemonService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('consulta o endpoint da PokéAPI com o ID informado', () => {
    let recebido: Pokemon | undefined;
    service.buscarPorId(25).subscribe(p => (recebido = p));

    const req = http.expectOne('https://pokeapi.co/api/v2/pokemon/25');
    expect(req.request.method).toBe('GET');
    req.flush(pikachu);

    expect(recebido).toEqual(pikachu);
  });

  it('sorteia sempre um inteiro entre 1 e 100', () => {
    for (let i = 0; i < 2000; i++) {
      const id = service.sortearId();
      expect(Number.isInteger(id)).toBe(true);
      expect(id).toBeGreaterThanOrEqual(ID_MINIMO);
      expect(id).toBeLessThanOrEqual(ID_MAXIMO);
    }
  });

  it('alcança os dois extremos do intervalo', () => {
    const spy = vi.spyOn(Math, 'random');
    spy.mockReturnValue(0);
    expect(service.sortearId()).toBe(1);
    spy.mockReturnValue(0.999999);
    expect(service.sortearId()).toBe(100);
    spy.mockRestore();
  });

  it('buscarAleatorio usa um ID sorteado na URL', () => {
    vi.spyOn(Math, 'random').mockReturnValue(0.5);
    service.buscarAleatorio().subscribe();

    http.expectOne('https://pokeapi.co/api/v2/pokemon/51').flush(pikachu);
    vi.restoreAllMocks();
  });

  it('converte hectogramas para quilogramas', () => {
    expect(service.converterPesoParaKg(60)).toBe(6);
    expect(service.converterPesoParaKg(69)).toBe(6.9);
  });
});
