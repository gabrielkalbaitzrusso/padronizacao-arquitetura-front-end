describe('Products Page E2E', () => {
  beforeEach(() => {
    cy.visit('/produtos');
  });

  it('deve exibir o título "Nossos Produtos"', () => {
    cy.get('.hero-products h2').should('contain', 'Nossos Produtos');
  });

  it('deve exibir uma lista de produtos usando o componente ProductCard', () => {
    cy.get('.product-list .product-card').should('have.length.at.least', 5);
    cy.get('.product-list .product-card').eq(0).find('.product-name').should('contain', 'Plataforma de Gestão Empresarial');
    cy.get('.product-list .product-card').eq(0).find('button').should('contain', 'Ver Detalhes');
  });

  it('o botão "Ver Detalhes" de um produto deve ser clicável', () => {
    cy.get('.product-list .product-card').eq(0).find('button').click();
    // Em um cenário real, isso navegaria para a página de detalhes do produto
    // Aqui, apenas verificamos que o clique ocorreu
  });

  it('deve exibir a seção "Pronto para Inovar?" com o botão "Solicitar Demonstração"', () => {
    cy.get('.call-to-action h2').should('contain', 'Pronto para Inovar?');
    cy.get('.call-to-action .common-button').should('contain', 'Solicitar Demonstração').click();
    // Similar aos outros botões, apenas loga no console
  });
});
