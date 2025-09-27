import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Home from './Home';
import { BrowserRouter as Router } from 'react-router-dom';

describe('Home Page', () => {
  test('renderiza o título de boas-vindas', () => {
    render(
      <Router>
        <Home />
      </Router>
    );
    expect(screen.getByText(/Bem-vindo à Minha Empresa/i)).toBeInTheDocument();
  });

  test('renderiza o botão "Saiba Mais" e responde ao clique', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    render(
      <Router>
        <Home />
      </Router>
    );
    const saibaMaisButton = screen.getByRole('button', { name: /Saiba Mais/i });
    expect(saibaMaisButton).toBeInTheDocument();
    fireEvent.click(saibaMaisButton);
    expect(consoleSpy).toHaveBeenCalledWith('Saiba Mais clicado');
    consoleSpy.mockRestore();
  });

  test('renderiza o botão "Fale Conosco" e responde ao clique', () => {
    const consoleSpy = jest.spyOn(console, 'log');
    render(
      <Router>
        <Home />
      </Router>
    );
    const faleConoscoButton = screen.getByRole('button', { name: /Fale Conosco/i });
    expect(faleConoscoButton).toBeInTheDocument();
    fireEvent.click(faleConoscoButton);
    expect(consoleSpy).toHaveBeenCalledWith('Fale Conosco clicado');
    consoleSpy.mockRestore();
  });

  test('renderiza as seções de pré-visualização (Quem Somos, Nossos Serviços, Entre em Contato)', () => {
    render(
      <Router>
        <Home />
      </Router>
    );
    expect(screen.getByRole('heading', { name: /Quem Somos/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Nossos Serviços/i })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: /Entre em Contato/i })).toBeInTheDocument();
  });

  test('renderiza imagens na seção "Quem Somos"', () => {
    render(
      <Router>
        <Home />
      </Router>
    );
    expect(screen.getByAltText(/Equipe trabalhando/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Reunião de negócios/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Colaboradores sorrindo/i)).toBeInTheDocument();
  });
});
