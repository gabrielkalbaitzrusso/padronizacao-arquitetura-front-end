describe('About Page E2E', () => {
  beforeEach(() => {
    cy.visit('/quem-somos');
  });

  it('deve exibir o título "Quem Somos"', () => {
    cy.get('.hero-about h2').should('contain', 'Quem Somos');
  });

  it('deve exibir a seção "Nossa Missão e Visão"', () => {
    cy.get('.mission-vision h2').should('contain', 'Nossa Missão e Visão');
    cy.get('.mission-vision p').should('contain', 'Missão:');
    cy.get('.mission-vision p').should('contain', 'Visão:');
    cy.get('.mission-vision .image-grid img').should('have.length', 2);
  });

  it('deve exibir a seção "Nossa Equipe" com 3 membros', () => {
    cy.get('.team-section h2').should('contain', 'Nossa Equipe');
    cy.get('.team-section .service-card').should('have.length', 3);
    cy.get('.team-section .service-card h3').eq(0).should('contain', 'João Silva');
    cy.get('.team-section .service-card h3').eq(1).should('contain', 'Maria Oliveira');
    cy.get('.team-section .service-card h3').eq(2).should('contain', 'Carlos Souza');
  });

  it('deve exibir imagens dos membros da equipe', () => {
    cy.get('.team-section .service-card img').should('have.length', 3);
    cy.get('.team-section .service-card img').eq(0).should('have.attr', 'alt', 'João Silva');
  });
});
