describe('Services Page E2E', () => {
  beforeEach(() => {
    cy.visit('/servicos');
  });

  it('deve exibir o título "Nossos Serviços"', () => {
    cy.get('.hero-services h2').should('contain', 'Nossos Serviços');
  });

  it('deve exibir uma lista de serviços com cards', () => {
    cy.get('.service-grid .service-card').should('have.length.at.least', 5);
    cy.get('.service-grid .service-card h3').eq(0).should('contain', 'Consultoria Estratégica');
    cy.get('.service-grid .service-card button').eq(0).should('contain', 'Saber Mais');
  });

  it('o botão "Saber Mais" de um serviço deve ser clicável', () => {
    cy.get('.service-grid .service-card button').eq(0).click();
    // Em um cenário real, isso navegaria para a página de detalhes do serviço
  });

  it('deve exibir a seção de depoimentos', () => {
    cy.get('.testimonials h2').should('contain', 'O que nossos clientes dizem');
    cy.get('.testimonials p').should('contain', 'A Minha Empresa transformou a forma como operamos.');
    cy.get('.testimonials p').should('contain', 'Serviços de alta qualidade e uma equipe sempre pronta para ajudar.');
  });
});
