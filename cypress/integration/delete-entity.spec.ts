describe('Delete entity', () => {
  const prefix = `Cypress delete ${Date.now()}`;
  const cancelName = `${prefix} cancel`;
  const deleteName = `${prefix} confirm`;
  let cancelId = 0;
  let deleteId = 0;

  before(() => {
    cy.createEntityFromUi({name: cancelName, email: 'cancel-del@example.com'}).then(
      (id) => {
        cancelId = id;
      },
    );
    cy.createEntityFromUi({name: deleteName, email: 'confirm-del@example.com'}).then(
      (id) => {
        deleteId = id;
      },
    );
  });

  after(() => {
    if (cancelId) {
      cy.deleteEntityApi(cancelId);
    }
    if (deleteId) {
      cy.deleteEntityApi(deleteId);
    }
    cy.cleanupEntitiesByPrefix(prefix);
  });

  it('opens the delete dialog and cancels without deleting', () => {
    cy.visitEntities();
    cy.searchEntity(cancelName);
    cy.getByTestId(`button-delete-entity-id-${cancelId}`).click();
    cy.contains('Eliminar entidad').should('be.visible');
    cy.contains('¿Seguro que querés eliminar esta entidad?').should(
      'be.visible',
    );
    cy.getByTestId('close_delete_entity_dialog_button').click();
    cy.contains('Eliminar entidad').should('not.exist');
    cy.getByTestId(`table-row-entity-id-${cancelId}`).should('exist');
    cy.request(`${Cypress.env('apiUrl')}/api/resource/${cancelId}`)
      .its('status')
      .should('eq', 200);
  });

  it('deletes the entity after confirming', () => {
    cy.visitEntities();
    cy.searchEntity(deleteName);
    cy.getByTestId(`table-row-entity-id-${deleteId}`).should('exist');
    cy.deleteEntityById(deleteId);
    cy.waitForEntityDeleted(deleteId, deleteName);
    cy.waitUntilDeletedFromList(deleteId, deleteName);
    cy.getByTestId('entities_empty_id').should(
      'contain',
      'No se encontraron entidades',
    );
    deleteId = 0;
  });
});
