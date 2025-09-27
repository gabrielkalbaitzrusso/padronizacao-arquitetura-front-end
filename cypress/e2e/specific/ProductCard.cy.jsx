import React from 'react';
import ProductCard from '../../components/specific/ProductCard';

const mockProduct = {
  id: 1,
  name: 'Cypress Product',
  description: 'This is a product for Cypress testing.',
  image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
};

describe('ProductCard Component E2E', () => {
  it('renderiza o card do produto corretamente', () => {
    cy.mount(<ProductCard product={mockProduct} onDetailsClick={() => {}} />);

    cy.get('.product-card').should('be.visible');
    cy.get('.product-image').should('have.attr', 'src', mockProduct.image);
    cy.get('.product-name').should('contain', mockProduct.name);
    cy.get('.product-description').should('contain', mockProduct.description);
    cy.get('button').should('contain', 'Ver Detalhes');
  });

  it('chama a função onDetailsClick ao clicar no botão', () => {
    const onDetailsClickSpy = cy.spy().as('onDetailsClickSpy');
    cy.mount(<ProductCard product={mockProduct} onDetailsClick={onDetailsClickSpy} />);

    cy.get('button').click();
    cy.get('@onDetailsClickSpy').should('have.been.calledOnceWith', mockProduct.id);
  });
});
