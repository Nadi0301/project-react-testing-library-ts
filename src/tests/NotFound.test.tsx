import { screen } from '@testing-library/react';
import App from '../App';
import renderWithRouter from '../renderWithRouter';

test('Testa se o componente notFound tem o comportamento esperado', () => {
  renderWithRouter(<App />, { route: '/rotaInexistente' });

  expect(screen.getByRole('heading', { name: 'Page requested not found' })).toBeInTheDocument();

  const img = screen.getByRole('img', { name: /pikachu crying because the page requested was not found/i });
  expect(img).toHaveAttribute('src', 'https://media.giphy.com/media/kNSeTs31XBZ3G/giphy.gif');
});
