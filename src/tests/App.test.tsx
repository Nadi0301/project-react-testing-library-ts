import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import renderWithRouter from '../renderWithRouter';
import App from '../App';

describe('Teste de navegação', () => {
  beforeEach(() => {
    renderWithRouter(<App />, { route: '/' });
  });

  test('Testa se o topo da aplicação contém um conjunto fixo de links de navegação', () => {
    const homeLink = screen.getByRole('link', { name: 'Home' });
    const aboutLink = screen.getByRole('link', { name: 'About' });
    const favoritesLink = screen.getByRole('link', { name: 'Favorite Pokémon' });

    expect(homeLink).toBeInTheDocument();
    expect(aboutLink).toBeInTheDocument();
    expect(favoritesLink).toBeInTheDocument();
  });

  test('Testa Navegação dos Home para Home', async () => {
    const homeLink = screen.getByRole('link', { name: 'Home' });
    await userEvent.click(homeLink);
    const h2TitleEl = screen.getByRole('heading', { name: /encountered pokémon/i });
    expect(h2TitleEl).toBeInTheDocument();
  });

  test('Testa Navegação dos Home para About', async () => {
    const aboutLink = screen.getByRole('link', { name: 'About' });
    await userEvent.click(aboutLink);
    const h2TitleEl = screen.getByRole('heading', { name: /about pokédex/i });
    expect(h2TitleEl).toBeInTheDocument();
  });

  test('Testa Navegação dos Home para Favorite Pokémon', async () => {
    const favoritesLink = screen.getByRole('link', { name: 'Favorite Pokémon' });
    await userEvent.click(favoritesLink);
    const h2TitleEl = screen.getByRole('heading', { name: /favorite pokémon/i });
    expect(h2TitleEl).toBeInTheDocument();
  });

  test('Testa Navegação dos Home com rota inválida', async () => {
    renderWithRouter(<App />, { route: '/xablau' });
    const h2TitleEl = screen.getByRole('heading', { name: /page requested not found/i });
    expect(h2TitleEl).toBeInTheDocument();
  });
});
