import React from 'react';
import { render, screen } from '@testing-library/react';
import Services from './Services';
import { BrowserRouter as Router } from 'react-router-dom';

describe('Services Page', () => {
  test('renderiza o título "Nossos Serviços"', () => {
    render(
      <Router>
        <Services />
      </Router>
    );
    expect(screen.getByRole('heading', { name: /Nossos Serviços/i })).toBeInTheDocument();
  });

  test('renderiza uma lista de serviços', () => {
    render(
      <Router>
        <Services />
      </Router>
    );
    expect(screen.getByText(/Consultoria Estratégica/i)).toBeInTheDocument();
    expect(screen.getByText(/Desenvolvimento de Software/i)).toBeInTheDocument();
    expect(screen.getByText(/Marketing Digital/i)).toBeInTheDocument();
    expect(screen.getAllByRole('button', { name: /Saber Mais/i }).length).toBeGreaterThanOrEqual(5);
  });

  test('renderiza a seção de depoimentos', () => {
    render(
      <Router>
        <Services />
      </Router>
    );
    expect(screen.getByRole('heading', { name: /O que nossos clientes dizem/i })).toBeInTheDocument();
    expect(screen.getByText(/A Minha Empresa transformou a forma como operamos./i)).toBeInTheDocument();
    expect(screen.getByText(/Serviços de alta qualidade e uma equipe sempre pronta para ajudar./i)).toBeInTheDocument();
  });
});
