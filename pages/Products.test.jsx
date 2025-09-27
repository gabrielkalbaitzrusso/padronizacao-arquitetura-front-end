import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Products from './Products';
import { BrowserRouter as Router } from 'react-router-dom';

describe('Products Page', () => {
  test('renderiza o título "Nossos Produtos"', () => {
    render(
      <Router>
        <Products />
      </Router>
    );
    expect(screen.getByRole('heading', { name: /Nossos Produtos/i })).toBeInTheDocument();
  });

  test('renderiza uma lista de produtos', () => {
    render(
      <Router>
        <Products />
      </Router>
    );
    expect(screen.getByText(/Plataforma de Gestão Empresarial/i)).toBeInTheDocument();
    expect(screen.getByText(/Sistema de CRM Inteligente/i)).toBeInTheDocument();
    expect(screen.getByText(/Aplicativo Mobile Personalizado/i)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Ver Detalhes/i }).length).toBeGreaterThanOrEqual(5);
  });

  test('o botão "Solicitar Demonstração" responde ao clique', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    render(
      <Router>
        <Products />
      </Router>
    );
    const demoButton = screen.getByRole('button', { name: /Solicitar Demonstração/i });
    fireEvent.click(demoButton);
    expect(consoleSpy).toHaveBeenCalledWith('Solicitar Demonstração clicado');
    consoleSpy.mockRestore();
  });

  test('chama a função handleProductDetails ao clicar em "Ver Detalhes" de um produto', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    render(
      <Router>
        <Products />
      </Router>
    );
    const firstProductDetailsButton = screen.getAllByRole('button', { name: /Ver Detalhes/i })[0];
    fireEvent.click(firstProductDetailsButton);
    expect(consoleSpy).toHaveBeenCalledWith('Ver detalhes do produto: 1');
    consoleSpy.mockRestore();
  });
});
