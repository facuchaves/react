describe('Add entity', () => {
  const prefix = `Cypress add ${Date.now()}`;

  const uniqueName = (label: string) => `${prefix} ${label}`;

  after(() => {
    cy.cleanupEntitiesByPrefix(prefix);
  });

  beforeEach(() => {
    cy.visitEntities();
  });

  it('opens and closes the add modal', () => {
    cy.getByTestId('modal_add_entity_test_id').should('not.exist');
    cy.openAddModal();
    cy.getByTestId('modal_add_entity_test_id')
      .should('be.visible')
      .and('contain', 'Agregar entidad');
    cy.closeAddModal();
  });

  it('closes the add modal with cancel without creating', () => {
    cy.openAddModal();
    cy.fillEntityForm({name: `${prefix} cancelled`, email: 'cancel@example.com'});
    cy.closeAddModal();
    cy.searchByName(`${prefix} cancelled`);
    cy.getByTestId('entities_empty_id').should(
      'contain',
      'No se encontraron entidades',
    );
  });

  it('fails when required fields are empty', () => {
    cy.openAddModal();
    cy.expectSaveDisabled('save_entity_button_id');
    cy.expectRequiredFields();
    cy.getByTestId('modal_add_entity_test_id').should('be.visible');
  });

  it('fails when name is empty', () => {
    cy.openAddModal();
    cy.fillEntityForm({email: 'only-email@example.com'});
    cy.getByTestId('name_test_id').find('input').focus().blur();
    cy.getByTestId('name_test_id').should('contain', 'Este campo es obligatorio');
    cy.expectSaveDisabled('save_entity_button_id');
    cy.getByTestId('modal_add_entity_test_id').should('be.visible');
  });

  it('fails when email is empty', () => {
    cy.openAddModal();
    cy.fillEntityForm({name: `${prefix} missing email`});
    cy.getByTestId('email_test_id').find('input').focus().blur();
    cy.getByTestId('email_test_id').should(
      'contain',
      'Este campo es obligatorio',
    );
    cy.expectSaveDisabled('save_entity_button_id');
    cy.getByTestId('modal_add_entity_test_id').should('be.visible');
  });

  it('fails when email format is invalid', () => {
    cy.openAddModal();
    cy.fillEntityForm({
      name: `${prefix} bad email`,
      email: 'not-an-email',
    });
    cy.getByTestId('email_test_id').find('input').blur();
    cy.expectFieldError('email_test_id', 'El email no es válido');
    cy.expectSaveDisabled('save_entity_button_id');
    cy.getByTestId('modal_add_entity_test_id').should('be.visible');
  });

  it('revalidates email on change after the first blur', () => {
    cy.openAddModal();
    cy.fillEntityForm({
      name: `${prefix} live email`,
      email: 'not-an-email',
    });
    cy.getByTestId('email_test_id').should('not.contain', 'El email no es válido');
    cy.getByTestId('email_test_id').find('input').blur();
    cy.expectFieldError('email_test_id', 'El email no es válido');
    cy.fillField('email_test_id', 'live@example.com');
    cy.getByTestId('email_test_id').should('not.contain', 'El email no es válido');
    cy.getByTestId('save_entity_button_id').should('not.be.disabled');
    cy.clearField('email_test_id');
    cy.expectFieldError('email_test_id', 'Este campo es obligatorio');
    cy.expectSaveDisabled('save_entity_button_id');
    cy.fillField('email_test_id', 'still-bad');
    cy.expectFieldError('email_test_id', 'El email no es válido');
  });

  it('fails when score is greater than 100', () => {
    cy.openAddModal();
    cy.fillEntityForm({
      name: `${prefix} high score`,
      email: 'score@example.com',
      score: '101',
    });
    cy.getByTestId('score_test_id').find('input').blur();
    cy.expectFieldError('score_test_id', 'El puntaje debe estar entre 0 y 100');
    cy.expectSaveDisabled('save_entity_button_id');
    cy.getByTestId('modal_add_entity_test_id').should('be.visible');
  });

  it('fails when score is less than 0', () => {
    cy.openAddModal();
    cy.fillEntityForm({
      name: `${prefix} low score`,
      email: 'score@example.com',
      score: '-1',
    });
    cy.getByTestId('score_test_id').find('input').blur();
    cy.expectFieldError('score_test_id', 'El puntaje debe estar entre 0 y 100');
    cy.expectSaveDisabled('save_entity_button_id');
    cy.getByTestId('modal_add_entity_test_id').should('be.visible');
  });

  it('fails when score is not an integer', () => {
    cy.openAddModal();
    cy.fillEntityForm({
      name: `${prefix} decimal score`,
      email: 'score@example.com',
      score: '10.5',
    });
    cy.getByTestId('score_test_id').find('input').blur();
    cy.expectFieldError('score_test_id', 'El puntaje debe ser un número entero');
    cy.expectSaveDisabled('save_entity_button_id');
    cy.getByTestId('modal_add_entity_test_id').should('be.visible');
  });

  it('fails when description is longer than 500 characters', () => {
    cy.openAddModal();
    cy.fillEntityForm({
      name: `${prefix} long description`,
      email: 'desc@example.com',
      description: 'x'.repeat(501),
    });
    cy.getByTestId('description_test_id').find('input').blur();
    cy.expectFieldError(
      'description_test_id',
      'La descripción no puede superar los 500 caracteres',
    );
    cy.expectSaveDisabled('save_entity_button_id');
    cy.getByTestId('modal_add_entity_test_id').should('be.visible');
  });

  it('creates an entity with only required fields', () => {
    const name = uniqueName('required');
    cy.addEntity({name, email: 'required@example.com'});
    cy.searchEntity(name);
    cy.contains(name).should('be.visible');
  });

  it('creates an entity with every field filled', () => {
    const name = uniqueName('full');
    cy.addEntity({
      name,
      email: 'full@example.com',
      score: '77',
      description: 'Full Cypress entity',
      phone: '1155550000',
      dueDate: '2026-12-31',
      status: 'ACTIVE',
      active: false,
    });
    cy.searchEntity(name);
    cy.findEntityIdByName(name).then((id) => {
      cy.getByTestId(`row-entity-name-${id}`).click();
      cy.contains(name).should('be.visible');
      cy.contains('Puntaje: 77').should('be.visible');
      cy.contains('Descripción: Full Cypress entity').should('be.visible');
      cy.contains('Estado: ACTIVE').should('be.visible');
      cy.contains('Activo: no').should('be.visible');
      cy.contains('Fecha: 2026-12-31').should('be.visible');
      cy.contains('Email: full@example.com').should('be.visible');
      cy.contains('Teléfono: 1155550000').should('be.visible');
    });
  });

  it('closes the success alert after creating', () => {
    const name = uniqueName('alert');
    cy.addEntity({name});
    cy.getByTestId('success_alert_test_id').should('contain', 'Entidad agregada');
    cy.get('[aria-label="close"]').click();
    cy.getByTestId('success_alert_test_id').should('not.be.visible');
  });
});
