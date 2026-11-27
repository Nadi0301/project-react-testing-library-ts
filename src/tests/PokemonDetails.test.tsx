import { screen } from '@testing-library/react';
import renderWithRouter from '../renderWithRouter';

import App from '../App';

test('', () => {});
const pokemon = '/pokemon/143';
const pokemon10 = '/pokemon/10';
describe('Teste se as informações detalhadas do Pokémon selecionado são mostradas na tela:', () => {
  it('A página deve conter um texto <name> Details, em que <name> é o nome do Pokémon.', () => {
    renderWithRouter(<App />, { route: pokemon });
    const pokemonDetailsTitle = screen.getByRole('heading', { name: /snorlax details/i });
    expect(pokemonDetailsTitle).toBeInTheDocument();
  });

  it('Não deve existir o link de navegação para os detalhes do Pokémon selecionado.', () => {
    renderWithRouter(<App />, { route: pokemon });

    const pokemonDetailsLink = screen.queryByRole('link', { name: /more details/i });
    expect(pokemonDetailsLink).not.toBeInTheDocument();
  });

  it('A seção de detalhes deve conter um heading h2 com o texto Summary.', () => {
    renderWithRouter(<App />, { route: pokemon });

    const pokemonDetailsSubTitleSummary = screen.getByRole('heading', { name: /summary/i, level: 2 });
    expect(pokemonDetailsSubTitleSummary).toBeInTheDocument();
  });

  it('A seção de detalhes deve conter um parágrafo com o resumo do Pokémon específico sendo visualizado.', () => {
    renderWithRouter(<App />, { route: pokemon });

    const pokemonDetailsText = screen.getByText(/what sounds like its cry may actually be its snores or the rumblings of its hungry belly\./i);
    expect(pokemonDetailsText).toBeInTheDocument();
  });
});

describe('Teste se existe na página uma seção com os mapas contendo as localizações do Pokémon:', () => {
  it('Na seção de detalhes, deverá haver um heading h2 com o texto Game Locations of <name>; em que <name> é o nome do Pokémon exibido.', () => {
    renderWithRouter(<App />, { route: '/pokemon/78' });

    const pokemonDetailsSubTitleLocations = screen.getByRole('heading', { name: /game locations of rapidash/i, level: 2 });
    expect(pokemonDetailsSubTitleLocations).toBeInTheDocument();
  });

  it('Todas as localizações do Pokémon devem ser mostradas na seção de detalhes.', () => {
    renderWithRouter(<App />, { route: '/pokemon/23' });

    const pokemonDetailLocations = screen.getAllByRole('img', { name: /ekans location/i });
    expect(pokemonDetailLocations).toHaveLength(1);
  });

  it('Devem ser exibidos o nome da localização e uma imagem do mapa em cada localização.', () => {
    renderWithRouter(<App />, { route: '/pokemon/23' });

    const pokemonDetailLocation = screen.getByRole('img', { name: /ekans location/i });
    expect(pokemonDetailLocation).toBeInTheDocument();
    expect(pokemonDetailLocation).toHaveAttribute('src', 'https://archives.bulbagarden.net/media/upload/e/ec/Johto_Goldenrod_City_Map.png');
    expect(pokemonDetailLocation).toHaveAttribute('alt', 'Ekans location');
  });
});

describe('Teste se o usuário pode favoritar um Pokémon por meio da página de detalhes:', () => {
  it('A página deve exibir um checkbox que permite favoritar o Pokémon.', () => {
    renderWithRouter(<App />, { route: pokemon10 });

    const pokemonFavCheckBox = screen.getByRole('checkbox', { name: /pokémon favoritado\?/i });
    expect(pokemonFavCheckBox).toBeInTheDocument();
  });

  it('Cliques alternados no checkbox devem adicionar e remover, respectivamente, o Pokémon da lista de favoritos.', async () => {
    const { user } = renderWithRouter(<App />, { route: pokemon10 });

    const pokemonFavCheckBox = screen.getByRole('checkbox', { name: /pokémon favoritado\?/i });
    expect(pokemonFavCheckBox).toBeInTheDocument();
    expect(pokemonFavCheckBox).not.toBeChecked();

    await user.click(pokemonFavCheckBox);

    expect(pokemonFavCheckBox).toBeChecked();

    await user.click(pokemonFavCheckBox);

    expect(pokemonFavCheckBox).not.toBeChecked();
  });

  it('O label do checkbox deve conter o texto Pokémon favoritado?.', () => {
    renderWithRouter(<App />, { route: pokemon10 });

    const pokemonFavLabel = screen.getByText(/pokémon favoritado\?/i);
    expect(pokemonFavLabel).toBeInTheDocument();
    expect(pokemonFavLabel).toHaveAttribute('for', 'favorite');
  });
});
