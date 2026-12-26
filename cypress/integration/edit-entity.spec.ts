describe('Edit entity', () => {
  const prefix = `Cypress edit ${Date.now()}`;
  const name = `${prefix} original`;
  let entityId = 0;

  before(() => {
    cy.createEntityFromUi({
      name,
      email: 'edit@example.com',
      score: '10',
      description: 'Original description',
      phone: '111',
      dueDate: '2026-01-01',
      status: 'DRAFT',
    }).then((id) => {
      entityId = id;
    });
  });

  after(() => {
    if (entityId) {
      cy.deleteEntityApi(entityId);
    }
    cy.cleanupEntitiesByPrefix(prefix);
  });

  it('cancels edit and returns to the detail page', () => {
    cy.openEditFromList(name);
    cy.fillField('name_test_id', `${name} ignored`);
    cy.getByTestId('cancel_edit_entity_button_id').click();
    cy.getByTestId('unsaved_leave_button_id').click();
    cy.location('pathname').should('eq', `/entity/${entityId}`);
    cy.contains(name).should('be.visible');
  });

  it('fails when required fields are empty', () => {
    cy.openEditFromList(name);
    cy.clearField('name_test_id');
    cy.clearField('email_test_id');
    cy.saveEditForm();
    cy.expectRequiredFields();
    cy.location('pathname').should('eq', `/entity/${entityId}/edit`);
  });

  it('fails when name is empty', () => {
    cy.openEditFromList(name);
    cy.clearField('name_test_id');
    cy.saveEditForm();
    cy.getByTestId('name_test_id').should('contain', 'Este campo es obligatorio');
    cy.expectFormError('Hay errores para resolver');
  });

  it('fails when email is empty', () => {
    cy.openEditFromList(name);
    cy.clearField('email_test_id');
    cy.saveEditForm();
    cy.getByTestId('email_test_id').should(
      'contain',
      'Este campo es obligatorio',
    );
    cy.expectFormError('Hay errores para resolver');
  });

  it('fails when email format is invalid', () => {
    cy.openEditFromList(name);
    cy.fillField('email_test_id', 'bad-email');
    cy.saveEditForm();
    cy.expectFormError('contact.email must be an email');
    cy.location('pathname').should('eq', `/entity/${entityId}/edit`);
  });

  it('fails when score is greater than 100', () => {
    cy.openEditFromList(name);
    cy.fillField('score_test_id', '101');
    cy.saveEditForm();
    cy.expectFormError('score must not be greater than 100');
  });

  it('fails when score is less than 0', () => {
    cy.openEditFromList(name);
    cy.fillField('score_test_id', '-1');
    cy.saveEditForm();
    cy.expectFormError('score must not be less than 0');
  });

  it('fails when score is not an integer', () => {
    cy.openEditFromList(name);
    cy.fillField('score_test_id', '8.2');
    cy.saveEditForm();
    cy.expectFormError('score must be an integer number');
  });

  it('fails when description is longer than 500 characters', () => {
    cy.openEditFromList(name);
    cy.fillField('description_test_id', 'y'.repeat(501));
    cy.saveEditForm();
    cy.expectFormError(
      'description must be shorter than or equal to 500 characters',
    );
  });

  it('shows an error for a missing entity', () => {
    cy.visit('/entity/999999/edit');
    cy.get('[data-testid="edit_entity_form_test_id"]').should('not.exist');
    cy.getByTestId('not_found_page_id').should('be.visible');
  });

  it('replaces every field with PUT', () => {
    const updatedName = `${prefix} replaced`;
    cy.openEditFromList(name);
    cy.fillEntityForm({
      name: updatedName,
      email: 'replaced@example.com',
      score: '44',
      description: 'Replaced description',
      phone: '222',
      dueDate: '2026-06-15',
      status: 'ARCHIVED',
      active: false,
    });
    cy.saveEditForm();
    cy.location('pathname').should('eq', `/entity/${entityId}`);
    cy.waitForEntityName(entityId, updatedName);
    cy.reload();
    cy.contains(updatedName).should('be.visible');
    cy.contains('Puntaje: 44').should('be.visible');
    cy.contains('Descripción: Replaced description').should('be.visible');
    cy.contains('Estado: ARCHIVED').should('be.visible');
    cy.contains('Activo: no').should('be.visible');
    cy.contains('Fecha: 2026-06-15').should('be.visible');
    cy.contains('Email: replaced@example.com').should('be.visible');
    cy.contains('Teléfono: 222').should('be.visible');
  });
});
