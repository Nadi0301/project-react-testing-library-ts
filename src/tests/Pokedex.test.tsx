import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import renderWithRouter from '../renderWithRouter';
import App from '../App';
import pokemonList from '../data';

test('Teste se a página contém um heading h2 com o texto Encountered Pokémon', () => {
  renderWithRouter(<App />, { route: '/' });
  const h2TitleEl = screen.getByRole('heading', { name: /encountered pokémon/i });
  expect(h2TitleEl).toBeInTheDocument();
});
test('Testa se é exibido o próximo Pokémon da lista quando o botão Próximo Pokémon é clicado', async () => {
  renderWithRouter(<App />, { route: '/' });
  pokemonList.forEach(async (pokemon) => {
    const nextPokemonBtn = screen.getByRole('button', { name: /próximo pokémon/i });
    await waitFor(() => expect(screen
      .getByText(pokemon.name).textContent).toBe(pokemon.name));
    await userEvent.click(nextPokemonBtn);
  });
});
test('Teste se a Pokédex tem os botões de filtro', () => {
  renderWithRouter(<App />, { route: '/' });
  const pokemonTypes = screen.getAllByTestId('pokemon-type-button');
  expect(pokemonTypes).toHaveLength(7);
  expect(pokemonTypes[0].textContent).toBe('Electric');
  expect(pokemonTypes[1].textContent).toBe('Fire');
  expect(pokemonTypes[2].textContent).toBe('Bug');
  expect(pokemonTypes[3].textContent).toBe('Poison');
  expect(pokemonTypes[4].textContent).toBe('Psychic');
  expect(pokemonTypes[5].textContent).toBe('Normal');
  expect(pokemonTypes[6].textContent).toBe('Dragon');
});
test('testa se os botões de filtro eletric funciona corretamente', async () => {
  renderWithRouter(<App />, { route: '/' });
  const pokemonType = screen.getByRole('button', { name: /electric/i });
  const nextPokemonBtn = screen.getByRole('button', { name: /próximo pokémon/i });
  const filteredPokemons = pokemonList
    .filter((pokemon) => pokemon.type === pokemonType.textContent);
  expect(filteredPokemons).toHaveLength(1);
  await userEvent.click(pokemonType);
  expect(nextPokemonBtn).toBeDisabled();
  expect(
    screen.getByText(filteredPokemons[0].name).textContent,
  ).toBe(filteredPokemons[0].name);
});
test('testa se os botões de filtro Fire funciona corretamente', async () => {
  renderWithRouter(<App />, { route: '/' });
  const pokemonType = screen.getByRole('button', { name: /fire/i });
  const nextPokemonBtn = screen.getByRole('button', { name: /próximo pokémon/i });
  const filteredPokemons = pokemonList
    .filter((pokemon) => pokemon.type === pokemonType.textContent);
  expect(filteredPokemons).toHaveLength(2);
  await userEvent.click(pokemonType);
  expect(nextPokemonBtn).toBeEnabled();
  filteredPokemons.forEach(async (pokemon) => {
    await waitFor(() => expect(screen
      .getByText(pokemon.name).textContent).toBe(pokemon.name));
    await userEvent.click(nextPokemonBtn);
  });
});
