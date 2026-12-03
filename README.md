# App Pokémon Aleatório (Ionic + Angular)

Aplicativo feito em Ionic com Angular (usando NgModules, sem standalone) para a Lista de Exercícios 1 de Desenvolvimento Mobile (AV2). O app consome a [PokéAPI](https://pokeapi.co/) e sorteia um Pokémon aleatório entre os IDs 1 e 100, mostrando a foto, o nome e o peso convertido em kg.

## O que o app faz

- Tem duas abas diferentes, cada uma com seu próprio botão para sortear um Pokémon sem interferir na outra.
- Converte o peso que vem da API (em hectogramas) dividindo por 10 para mostrar em `kg`.
- Mostra um spinner de carregamento enquanto busca na API e trava o botão para não clicar várias vezes seguidas.
- Se der erro na requisição ou faltar internet, exibe uma mensagem avisando para tentar de novo.

## Tecnologias usadas

- Ionic 8 e Angular 21 (com NgModules)
- TypeScript, RxJS (`Observable` / `subscribe`) e `HttpClient`
- Vitest para os testes unitários

## Como rodar o projeto

Você precisa ter o Node.js (versão 20.19+ ou 22+) e o npm instalados.

```bash
git clone https://github.com/cacodo/pokemon-mobile?tab=MIT-1-ov-file
cd pokemon-mobile
npm install
npm start
```


---
*Nota: Ferramentas de IA foram utilizadas como auxílio na escrita de parte do código, estilização e testes durante o desenvolvimento deste trabalho acadêmico.*
