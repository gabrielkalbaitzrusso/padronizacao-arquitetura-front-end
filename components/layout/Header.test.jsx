import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Header from './Header';

describe('Header', () => {
  test('renderiza o nome da empresa', () => {
    render(
      <Router>
        <Header />
      </Router>
    );
    expect(screen.getByText(/Minha Empresa/i)).toBeInTheDocument();
  });

  test('renderiza todos os links de navegação', () => {
    render(
      <Router>
        <Header />
      </Router>
    );
    expect(screen.getByRole('link', { name: /Home/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Quem Somos/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Produtos/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Serviços/i })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Contato/i })).toBeInTheDocument();
  });

  test('os links de navegação têm os atributos href corretos', () => {
    render(
      <Router>
        <Header />
      </Router>
    );
    expect(screen.getByRole('link', { name: /Home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /Quem Somos/i })).toHaveAttribute('href', '/quem-somos');
    expect(screen.getByRole('link', { name: /Produtos/i })).toHaveAttribute('href', '/produtos');
    expect(screen.getByRole('link', { name: /Serviços/i })).toHaveAttribute('href', '/servicos');
    expect(screen.getByRole('link', { name: /Contato/i })).toHaveAttribute('href', '/contato');
  });
});
