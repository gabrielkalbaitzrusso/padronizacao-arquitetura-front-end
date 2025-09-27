describe('Home Page E2E', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('deve exibir o título de boas-vindas', () => {
    cy.get('.hero-section h2').should('contain', 'Bem-vindo à Minha Empresa');
  });

  it('deve exibir o botão "Saiba Mais" e ser clicável', () => {
    cy.get('.hero-section .common-button').should('contain', 'Saiba Mais').click();
    // Como o clique apenas loga no console, não há mudança visível na UI para asserir
    // Em um cenário real, você testaria a navegação ou uma ação resultante
  });

  it('deve exibir a seção "Quem Somos" com imagens', () => {
    cy.get('.about-preview-section h2').should('contain', 'Quem Somos');
    cy.get('.about-preview-section .image-grid img').should('have.length', 3);
  });

  it('deve exibir a seção "Nossos Serviços" com cards de serviço', () => {
    cy.get('.services-preview-section h2').should('contain', 'Nossos Serviços');
    cy.get('.services-preview-section .service-card').should('have.length', 3);
    cy.get('.services-preview-section .service-card h3').eq(0).should('contain', 'Consultoria');
  });

  it('deve exibir a seção "Entre em Contato" com o botão "Fale Conosco"', () => {
    cy.get('.contact-preview-section h2').should('contain', 'Entre em Contato');
    cy.get('.contact-preview-section .common-button').should('contain', 'Fale Conosco').click();
    // Similar ao "Saiba Mais", apenas loga no console
  });
});
