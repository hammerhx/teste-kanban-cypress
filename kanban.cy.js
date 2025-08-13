describe('Testes E2E - Quadro Kanban', () => {
  beforeEach(() => {
    cy.visit('https://kanban-dusky-five.vercel.app/');
  });

  it('Verifica se o quadro carrega corretamente', () => {
    cy.contains('Quadro Kanban').should('be.visible');
    cy.contains('To Do').should('be.visible');
    cy.contains('In Progress').should('be.visible');
    cy.contains('Done').should('be.visible');
  });

  it('Adiciona uma nova lista', () => {
    cy.contains('Adicionar outra lista').click();
    cy.get('input').type('Nova Lista');
    cy.contains('Salvar').click();
    cy.contains('Nova Lista').should('exist');
  });

  it('Adiciona uma nova tarefa na coluna To Do', () => {
    cy.contains('To Do').parent().within(() => {
      cy.contains('Adicionar Tarefa').click();
    });
    cy.get('input').type('Tarefa Teste');
    cy.contains('Salvar').click();
    cy.contains('Tarefa Teste').should('exist');
  });

  it('Alterna o modo escuro/claro', () => {
    cy.get('button').last().click();
  });
});
