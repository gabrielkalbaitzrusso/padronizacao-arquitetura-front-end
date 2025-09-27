describe('Footer E2E', () => {
  beforeEach(() => {
    cy.visit('/'); // Visita a página inicial para garantir que o Footer esteja presente
  });

  it('deve exibir o texto de direitos autorais com o ano atual', () => {
    const currentYear = new Date().getFullYear();
    cy.get('.main-footer p').should('contain', `© ${currentYear} Minha Empresa. Todos os direitos reservados.`);
  });

  it('deve exibir links para redes sociais', () => {
    cy.get('.social-links a[aria-label="Facebook"]').should('be.visible').and('have.attr', 'href', '#');
    cy.get('.social-links a[aria-label="Twitter"]').should('be.visible').and('have.attr', 'href', '#');
    cy.get('.social-links a[aria-label="Instagram"]').should('be.visible').and('have.attr', 'href', '#');
  });

  it('os links de redes sociais devem ser clicáveis (sem navegação externa)', () => {
    cy.get('.social-links a[aria-label="Facebook"]').click();
    // Como o href é '#', a página não deve recarregar ou navegar para outro domínio
    cy.url().should('eq', 'http://localhost:5173/');
  });
});
