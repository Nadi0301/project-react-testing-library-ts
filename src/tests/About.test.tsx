import { screen } from '@testing-library/react';
import { About } from '../pages';
import renderWithRouter from '../renderWithRouter';

test('', () => {});

describe('Testa se o componente About tem o comportamento esperado', () => {
  beforeEach(() => {
    renderWithRouter(<About />, { route: '/about' });
  });

  it('Testa se o texto com as informações sobre a pokédex estão na tela', () => {
    const firstParagraphEl = screen.getByText(
      /this application simulates a pokédex, a digital encyclopedia containing all pokémon/i,
    );

    const secondParagraphEl = screen.getByText(
      /one can filter pokémon by type, and see more details for each one of them/i,
    );

    expect(firstParagraphEl).toBeInTheDocument();
    expect(secondParagraphEl).toBeInTheDocument();
  });

  it('Testa se o título about pokédex está na tela', () => {
    const aboutTitle = screen.getByRole('heading', {
      name: /about pokédex/i,
    });

    expect(aboutTitle).toBeInTheDocument();
  });

  it('Testa se a imagem da pokédex está na tela', () => {
    const imageUrl = 'https://cdn2.bulbagarden.net/upload/thumb/8/86/Gen_I_Pok%C3%A9dex.png/800px-Gen_I_Pok%C3%A9dex.png';

    const pokedexImage = screen.getByRole('img', {
      name: /pokédex/i,
    });

    expect(pokedexImage).toHaveAttribute('src', imageUrl);
  });
});
