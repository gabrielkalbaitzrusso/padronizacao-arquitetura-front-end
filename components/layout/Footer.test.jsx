import React from 'react';
import { render, screen } from '@testing-library/react';
import Footer from './Footer';

describe('Footer', () => {
  test('renderiza o texto de direitos autorais com o ano atual', () => {
    render(<Footer />);
    const currentYear = new Date().getFullYear();
    expect(screen.getByText(new RegExp(`© ${currentYear} Minha Empresa. Todos os direitos reservados.`, 'i'))).toBeInTheDocument();
  });

  test('renderiza links para redes sociais', () => {
    render(<Footer />);
    expect(screen.getByLabelText(/Facebook/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Twitter/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Instagram/i)).toBeInTheDocument();
  });

  test('os links de redes sociais têm href="#" por padrão', () => {
    render(<Footer />);
    expect(screen.getByLabelText(/Facebook/i)).toHaveAttribute('href', '#');
    expect(screen.getByLabelText(/Twitter/i)).toHaveAttribute('href', '#');
    expect(screen.getByLabelText(/Instagram/i)).toHaveAttribute('href', '#');
  });
});
