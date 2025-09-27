import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import Button from './Button';

describe('Button', () => {
  test('renderiza o botão com o texto correto', () => {
    render(<Button>Clique Aqui</Button>);
    expect(screen.getByText(/Clique Aqui/i)).toBeInTheDocument();
  });

  test('chama a função onClick quando clicado', () => {
    const handleClick = jest.fn();
    render(<Button onClick={handleClick}>Testar Clique</Button>);
    fireEvent.click(screen.getByText(/Testar Clique/i));
    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  test('aplica a variante primária por padrão', () => {
    render(<Button>Botão Primário</Button>);
    const button = screen.getByText(/Botão Primário/i);
    expect(button).toHaveClass('primary');
  });

  test('aplica a variante secundária quando especificado', () => {
    render(<Button variant="secondary">Botão Secundário</Button>);
    const button = screen.getByText(/Botão Secundário/i);
    expect(button).toHaveClass('secondary');
  });

  test('aplica classes adicionais', () => {
    render(<Button className="custom-class">Botão Customizado</Button>);
    const button = screen.getByText(/Botão Customizado/i);
    expect(button).toHaveClass('custom-class');
  });
});
