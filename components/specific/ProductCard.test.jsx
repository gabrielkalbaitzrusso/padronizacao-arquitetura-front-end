import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import ProductCard from './ProductCard';

const mockProduct = {
  id: 1,
  name: 'Produto Teste',
  description: 'Descrição do produto de teste.',
  image: 'https://example.com/image.jpg',
};

describe('ProductCard', () => {
  test('renderiza o card com as informações do produto', () => {
    render(<ProductCard product={mockProduct} onDetailsClick={() => {}} />);

    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
    expect(screen.getByAltText(mockProduct.name)).toHaveAttribute('src', mockProduct.image);
    expect(screen.getByRole('button', { name: /Ver Detalhes/i })).toBeInTheDocument();
  });

  test('chama a função onDetailsClick com o ID do produto quando o botão é clicado', () => {
    const handleDetailsClick = jest.fn();
    render(<ProductCard product={mockProduct} onDetailsClick={handleDetailsClick} />);

    fireEvent.click(screen.getByRole('button', { name: /Ver Detalhes/i }));
    expect(handleDetailsClick).toHaveBeenCalledTimes(1);
    expect(handleDetailsClick).toHaveBeenCalledWith(mockProduct.id);
  });
});
