describe('Patch entity', () => {
  const prefix = `Cypress patch ${Date.now()}`;
  const name = `${prefix} original`;
  let entityId = 0;

  before(() => {
    cy.createEntityFromUi({
      name,
      email: 'patch@example.com',
      score: '10',
      description: 'Patch original',
      phone: '333',
      dueDate: '2026-02-02',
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

  it('cancels patch and returns to the detail page', () => {
    cy.openPatchFromList(name);
    cy.fillField('score_test_id', '99');
    cy.getByTestId('cancel_patch_entity_button_id').click();
    cy.getByTestId('unsaved_leave_button_id').click();
    cy.location('pathname').should('eq', `/entity/${entityId}`);
    cy.contains('Puntaje: 10').should('be.visible');
  });

  it('fails when no fields changed', () => {
    cy.openPatchFromList(name);
    cy.savePatchForm();
    cy.expectFormError('No hay campos modificados');
    cy.location('pathname').should('eq', `/entity/${entityId}/patch`);
  });

  it('fails when required fields are empty', () => {
    cy.openPatchFromList(name);
    cy.clearField('name_test_id');
    cy.clearField('email_test_id');
    cy.savePatchForm();
    cy.expectRequiredFields();
  });

  it('fails when name is empty', () => {
    cy.openPatchFromList(name);
    cy.clearField('name_test_id');
    cy.savePatchForm();
    cy.getByTestId('name_test_id').should('contain', 'Este campo es obligatorio');
    cy.expectFormError('Hay errores para resolver');
  });

  it('fails when email is empty', () => {
    cy.openPatchFromList(name);
    cy.clearField('email_test_id');
    cy.savePatchForm();
    cy.getByTestId('email_test_id').should(
      'contain',
      'Este campo es obligatorio',
    );
    cy.expectFormError('Hay errores para resolver');
  });

  it('fails when email format is invalid', () => {
    cy.openPatchFromList(name);
    cy.fillField('email_test_id', 'bad-email');
    cy.savePatchForm();
    cy.expectFormError('contact.email must be an email');
  });

  it('fails when score is greater than 100', () => {
    cy.openPatchFromList(name);
    cy.fillField('score_test_id', '101');
    cy.savePatchForm();
    cy.expectFormError('score must not be greater than 100');
  });

  it('fails when score is less than 0', () => {
    cy.openPatchFromList(name);
    cy.fillField('score_test_id', '-1');
    cy.savePatchForm();
    cy.expectFormError('score must not be less than 0');
  });

  it('fails when description is longer than 500 characters', () => {
    cy.openPatchFromList(name);
    cy.fillField('description_test_id', 'z'.repeat(501));
    cy.savePatchForm();
    cy.expectFormError(
      'description must be shorter than or equal to 500 characters',
    );
  });

  it('shows an error for a missing entity', () => {
    cy.visit('/entity/999999/patch');
    cy.get('[data-testid="patch_entity_form_test_id"]').should('not.exist');
    cy.getByTestId('not_found_page_id').should('be.visible');
  });

  it('patches only the name', () => {
    const updatedName = `${prefix} renamed`;
    cy.openPatchFromList(name);
    cy.fillField('name_test_id', updatedName);
    cy.savePatchForm();
    cy.waitForEntityName(entityId, updatedName);
    cy.reload();
    cy.contains(updatedName).should('be.visible');
    cy.contains('Puntaje: 10').should('be.visible');
    cy.contains('Email: patch@example.com').should('be.visible');
  });

  it('patches only the score', () => {
    cy.visit(`/entity/${entityId}/patch`);
    cy.get('[data-testid="score_test_id"] input').should('have.value', '10');
    cy.fillField('score_test_id', '22');
    cy.savePatchForm();
    cy.waitForEntityScore(entityId, 22);
    cy.reload();
    cy.contains('Puntaje: 22').should('be.visible');
  });

  it('patches only the description', () => {
    cy.visit(`/entity/${entityId}/patch`);
    cy.fillField('description_test_id', 'Patched description');
    cy.savePatchForm();
    cy.waitForEntityField(entityId, 'description', 'Patched description');
    cy.reload();
    cy.contains('Descripción: Patched description').should('be.visible');
  });

  it('patches only the status', () => {
    cy.visit(`/entity/${entityId}/patch`);
    cy.selectOption('status_test_id', 'ACTIVE');
    cy.savePatchForm();
    cy.waitForEntityField(entityId, 'status', 'ACTIVE');
    cy.reload();
    cy.contains('Estado: ACTIVE').should('be.visible');
  });

  it('patches only the active flag', () => {
    cy.visit(`/entity/${entityId}/patch`);
    cy.fillEntityForm({active: false});
    cy.savePatchForm();
    cy.waitForEntityField(entityId, 'active', false);
    cy.reload();
    cy.contains('Activo: no').should('be.visible');
  });

  it('patches only the due date', () => {
    cy.visit(`/entity/${entityId}/patch`);
    cy.fillField('due_date_test_id', '2026-08-08');
    cy.savePatchForm();
    cy.waitForEntityField(entityId, 'dueDate', '2026-08-08');
    cy.reload();
    cy.contains('Fecha: 2026-08-08').should('be.visible');
  });

  it('patches only the phone', () => {
    cy.visit(`/entity/${entityId}/patch`);
    cy.fillField('phone_test_id', '444');
    cy.savePatchForm();
    cy.waitForEntityField(entityId, 'phone', '444');
    cy.reload();
    cy.contains('Teléfono: 444').should('be.visible');
  });

  it('patches only the email', () => {
    cy.visit(`/entity/${entityId}/patch`);
    cy.fillField('email_test_id', 'patched@example.com');
    cy.savePatchForm();
    cy.waitForEntityField(entityId, 'email', 'patched@example.com');
    cy.reload();
    cy.contains('Email: patched@example.com').should('be.visible');
  });
});
