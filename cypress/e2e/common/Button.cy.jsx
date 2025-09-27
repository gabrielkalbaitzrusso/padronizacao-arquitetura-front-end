import React from 'react';
import Button from '../../components/common/Button';

describe('Button Component E2E', () => {
  it('renderiza o botão e responde ao clique', () => {
    const onClickSpy = cy.spy().as('onClickSpy');
    cy.mount(<Button onClick={onClickSpy}>Test Button</Button>);
    cy.get('button').should('contain', 'Test Button');
    cy.get('button').click();
    cy.get('@onClickSpy').should('have.been.calledOnce');
  });

  it('aplica a variante correta', () => {
    cy.mount(<Button variant="secondary">Secondary Button</Button>);
    cy.get('button').should('have.class', 'secondary');
  });

  it('aplica classes adicionais', () => {
    cy.mount(<Button className="extra-class">Extra Class Button</Button>);
    cy.get('button').should('have.class', 'extra-class');
  });
});
