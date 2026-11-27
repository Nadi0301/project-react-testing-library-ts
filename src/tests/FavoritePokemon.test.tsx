import { screen } from '@testing-library/react';
import App from '../App';
import renderWithRouter from '../renderWithRouter';
import { FavoritePokemon } from '../pages';
import pokemonList from '../data';

describe('Testa o componente Favorite Pokemon', () => {
  test('Testa se é exibida na tela a mensagem "No favorite Pokémon found" caso a pessoa não tenha Pokémon favorito.', () => {
    renderWithRouter(<App />, { route: '/favorites' });
    const noFavorite = screen.getByText('No favorite Pokémon found');
    expect(noFavorite).toBeInTheDocument();
  });

  test('Testa se apenas os pokemons favoritos aparecem na tela', () => {
    renderWithRouter(<FavoritePokemon pokemonList={ [pokemonList[0]] } />);
    const name = screen.getByText('Pikachu');
    const type = screen.getByText('Electric');
    expect(name).toBeInTheDocument();
    expect(type).toBeInTheDocument();
  });
});
