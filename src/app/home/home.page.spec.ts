import { Observable, Subject, of, throwError } from 'rxjs';
import { HomePage } from './home.page';
import { OutroPokemonPage } from '../outro-pokemon/outro-pokemon.page';
import { Pokemon } from '../models/pokemon';
import { PokemonService } from '../services/pokemon.service';

const bulbasaur: Pokemon = {
  id: 1,
  name: 'bulbasaur',
  weight: 69,
  sprites: { front_default: 'https://exemplo.test/1.png' },
};

const charmander: Pokemon = {
  id: 4,
  name: 'charmander',
  weight: 85,
  sprites: { front_default: 'https://exemplo.test/4.png' },
};

function mockService(resposta: Observable<Pokemon>): PokemonService {
  return { buscarAleatorio: () => resposta } as unknown as PokemonService;
}

describe('HomePage', () => {
  it('inicia com os campos vazios', () => {
    const page = new HomePage(mockService(of(bulbasaur)));
    expect(page.pokemon).toBeNull();
    expect(page.carregando).toBe(false);
    expect(page.erro).toBeNull();
  });

  it('atualiza o carregamento e salva o pokémon ao finalizar', () => {
    const resposta = new Subject<Pokemon>();
    const page = new HomePage(mockService(resposta));

    page.buscarPokemon();
    expect(page.carregando).toBe(true);
    expect(page.pokemon).toBeNull();

    resposta.next(bulbasaur);
    resposta.complete();

    expect(page.carregando).toBe(false);
    expect(page.pokemon).toEqual(bulbasaur);
    expect(page.erro).toBeNull();
  });

  it('mostra erro quando a requisição falha e limpa ao tentar de novo', () => {
    const page = new HomePage(mockService(throwError(() => new Error('offline'))));
    page.buscarPokemon();

    expect(page.carregando).toBe(false);
    expect(page.pokemon).toBeNull();
    expect(page.erro).toContain('Não foi possível');

    (page as any).pokemonService = mockService(of(bulbasaur));
    page.buscarPokemon();

    expect(page.erro).toBeNull();
    expect(page.pokemon).toEqual(bulbasaur);
  });
});

describe('Independência entre as telas', () => {
  it('mantém os dados da Tela 2 separados da Tela 1', () => {
    const tela1 = new HomePage(mockService(of(bulbasaur)));
    const tela2 = new OutroPokemonPage(mockService(of(charmander)));

    tela1.buscarPokemon();
    expect(tela2.pokemon).toBeNull();

    tela2.buscarOutroPokemon();
    expect(tela2.pokemon).toEqual(charmander);
    expect(tela1.pokemon).toEqual(bulbasaur);
  });

  it('trata carregamento e erro na Tela 2', () => {
    const resposta = new Subject<Pokemon>();
    const tela2 = new OutroPokemonPage(mockService(resposta));

    tela2.buscarOutroPokemon();
    expect(tela2.carregando).toBe(true);

    resposta.error(new Error('falha'));
    expect(tela2.carregando).toBe(false);
    expect(tela2.pokemon).toBeNull();
    expect(tela2.erro).toContain('Não foi possível');
  });
});
