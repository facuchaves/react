describe('Entity CRUD', () => {
  const name = `Cypress crud ${Date.now()}`;
  const updatedName = `${name} edited`;
  let entityId = 0;

  after(() => {
    if (entityId) {
      cy.deleteEntityApi(entityId);
    }
  });

  it('creates, edits, patches, and deletes an entity from the UI', () => {
    cy.visitEntities();
    cy.addEntity({
      name,
      email: 'crud@example.com',
      score: '10',
      description: 'CRUD original',
    });
    cy.searchEntity(name);
    cy.findEntityIdByName(name).then((id) => {
      entityId = id;
    });

    cy.then(() => {
      cy.getByTestId(`button-edit-entity-id-${entityId}`).click();
      cy.get('[data-testid="name_test_id"] input').should('have.value', name);
      cy.fillField('name_test_id', updatedName);
      cy.saveEditForm();
      cy.location('pathname').should('eq', `/entity/${entityId}`);
      cy.waitForEntityName(entityId, updatedName);
      cy.reload();
      cy.contains(updatedName).should('be.visible');

      cy.getByTestId('open_patch_entity_button_id').click();
      cy.fillField('score_test_id', '33');
      cy.savePatchForm();
      cy.location('pathname').should('eq', `/entity/${entityId}`);
      cy.waitForEntityScore(entityId, 33);
      cy.reload();
      cy.contains('Puntaje: 33').should('be.visible');

      cy.visitEntities();
      cy.searchEntity(updatedName);
      cy.deleteEntityById(entityId);
      cy.waitForEntityDeleted(entityId, updatedName);
      cy.waitUntilDeletedFromList(entityId, updatedName);
      entityId = 0;
    });
  });
});
