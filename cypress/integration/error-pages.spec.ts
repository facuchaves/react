describe('Error pages', () => {
  it('shows the 404 page for an unknown route', () => {
    cy.visit('/ruta-inexistente');
    cy.getByTestId('not_found_page_id').should('be.visible');
    cy.contains('Página no encontrada').should('be.visible');
    cy.getByTestId('back_to_list_button_id').click();
    cy.location('pathname').should('eq', '/entities');
  });

  it('shows the 404 page for a missing entity', () => {
    cy.visit('/entity/999999');
    cy.getByTestId('not_found_page_id').should('be.visible');
  });

  it('shows the 500 page when the detail request fails', () => {
    cy.intercept('GET', '**/api/resource/999998', {
      statusCode: 500,
      body: {message: 'boom'},
    });
    cy.visit('/entity/999998');
    cy.getByTestId('server_error_page_id').should('be.visible');
    cy.contains('Algo salió mal').should('be.visible');
  });

  it('warns before leaving an unsaved edit', () => {
    const name = `Cypress unsaved ${Date.now()}`;
    cy.createEntityApi({name, email: 'unsaved@example.com'}).then((entity) => {
      cy.visit(`/entity/${entity.id}/edit`);
      cy.get('[data-testid="name_test_id"] input').should('have.value', name);
      cy.fillField('name_test_id', `${name} cambio`);
      cy.getByTestId('cancel_edit_entity_button_id').click();
      cy.getByTestId('unsaved_changes_dialog_id').should('be.visible');
      cy.getByTestId('unsaved_stay_button_id').click();
      cy.location('pathname').should('eq', `/entity/${entity.id}/edit`);
      cy.getByTestId('cancel_edit_entity_button_id').click();
      cy.getByTestId('unsaved_leave_button_id').click();
      cy.location('pathname').should('eq', `/entity/${entity.id}`);
      cy.deleteEntityApi(entity.id);
    });
  });
});
