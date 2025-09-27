import React from 'react';
import { render, screen } from '@testing-library/react';
import About from './About';
import { BrowserRouter as Router } from 'react-router-dom';

describe('About Page', () => {
  test('renderiza o título "Quem Somos"', () => {
    render(
      <Router>
        <About />
      </Router>
    );
    expect(screen.getByRole('heading', { name: /Quem Somos/i })).toBeInTheDocument();
  });

  test('renderiza a seção de Missão e Visão', () => {
    render(
      <Router>
        <About />
      </Router>
    );
    expect(screen.getByRole('heading', { name: /Nossa Missão e Visão/i })).toBeInTheDocument();
    expect(screen.getByText(/Missão:/i)).toBeInTheDocument();
    expect(screen.getByText(/Visão:/i)).toBeInTheDocument();
  });

  test('renderiza a seção da equipe com membros', () => {
    render(
      <Router>
        <About />
      </Router>
    );
    expect(screen.getByRole('heading', { name: /Nossa Equipe/i })).toBeInTheDocument();
    expect(screen.getByText(/João Silva/i)).toBeInTheDocument();
    expect(screen.getByText(/Maria Oliveira/i)).toBeInTheDocument();
    expect(screen.getByText(/Carlos Souza/i)).toBeInTheDocument();
  });

  test('renderiza imagens dos membros da equipe', () => {
    render(
      <Router>
        <About />
      </Router>
    );
    expect(screen.getByAltText(/João Silva/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Maria Oliveira/i)).toBeInTheDocument();
    expect(screen.getByAltText(/Carlos Souza/i)).toBeInTheDocument();
  });
});
