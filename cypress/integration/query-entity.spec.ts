describe('Query entities', () => {
  const prefix = `Cypress query ${Date.now()}`;
  const draftName = `${prefix} draft`;
  const activeName = `${prefix} active`;
  const archivedName = `${prefix} archived`;
  const pagePrefix = `${prefix} page`;
  let draftId = 0;
  let activeId = 0;
  let archivedId = 0;

  before(() => {
    cy.createEntityApi({
      name: draftName,
      score: 5,
      status: 'DRAFT',
      active: true,
      dueDate: '2026-01-01',
    }).then((entity) => {
      draftId = entity.id;
    });
    cy.createEntityApi({
      name: activeName,
      score: 50,
      status: 'ACTIVE',
      active: false,
      dueDate: '2026-06-01',
    }).then((entity) => {
      activeId = entity.id;
    });
    cy.createEntityApi({
      name: archivedName,
      score: 90,
      status: 'ARCHIVED',
      active: true,
      dueDate: '2026-12-01',
    }).then((entity) => {
      archivedId = entity.id;
    });

    for (let index = 1; index <= 11; index += 1) {
      const suffix = String(index).padStart(2, '0');
      cy.createEntityApi({
        name: `${pagePrefix} ${suffix}`,
        score: index,
        status: 'DRAFT',
        active: true,
      });
    }

    cy.waitForListedCount(prefix, 14);
  });

  after(() => {
    cy.cleanupEntitiesByPrefix(prefix);
  });

  beforeEach(() => {
    cy.visitEntities();
  });

  it('lists entities without filters', () => {
    cy.get('[data-testid^="table-row-entity-id-"]').should(
      'have.length.at.least',
      1,
    );
    cy.getByTestId('entities_pagination_id').should('be.visible');
    cy.getByTestId('entities_page_input_id').should('have.value', '1');
    cy.getByTestId('entities_page_label_id').should('contain', 'de');
  });

  it('searches by name', () => {
    cy.searchEntity(draftName);
    cy.getByTestId(`row-entity-name-${draftId}`).should('contain', draftName);
    cy.getByTestId(`table-row-entity-id-${activeId}`).should('not.exist');
  });

  it('shows the empty state when search has no matches', () => {
    cy.searchByName(`${prefix} missing result`);
    cy.getByTestId('entities_empty_id').should(
      'contain',
      'No se encontraron entidades',
    );
  });

  it('filters by status', () => {
    cy.applyListFilters({q: prefix, status: 'ACTIVE'});
    cy.getByTestId(`row-entity-name-${activeId}`).should('be.visible');
    cy.getByTestId(`table-row-entity-id-${draftId}`).should('not.exist');
    cy.getByTestId(`table-row-entity-id-${archivedId}`).should('not.exist');
  });

  it('filters by inactive entities', () => {
    cy.applyListFilters({q: prefix, active: 'No'});
    cy.getByTestId(`row-entity-name-${activeId}`).should('be.visible');
    cy.getByTestId(`table-row-entity-id-${draftId}`).should('not.exist');
  });

  it('filters by active entities', () => {
    cy.applyListFilters({q: prefix, active: 'Sí'});
    cy.getByTestId(`row-entity-name-${draftId}`).should('be.visible');
    cy.getByTestId(`row-entity-name-${archivedId}`).should('be.visible');
    cy.getByTestId(`table-row-entity-id-${activeId}`).should('not.exist');
  });

  it('combines search, status and active filters', () => {
    cy.applyListFilters({q: prefix, status: 'ARCHIVED', active: 'Sí'});
    cy.getByTestId(`row-entity-name-${archivedId}`).should('be.visible');
    cy.get('[data-testid^="table-row-entity-id-"]').should('have.length', 1);
  });

  it('sorts by score descending', () => {
    cy.applyListFilters({q: prefix, sort: 'Puntaje', order: 'DESC'});
    cy.get('[data-testid^="row-entity-name-"]')
      .first()
      .should('contain', archivedName);
  });

  it('sorts by name descending', () => {
    cy.applyListFilters({q: pagePrefix, sort: 'Nombre', order: 'DESC'});
    cy.get('[data-testid^="row-entity-name-"]')
      .first()
      .should('contain', `${pagePrefix} 11`);
  });

  it('sorts by due date ascending', () => {
    cy.applyListFilters({q: prefix, sort: 'Fecha', order: 'ASC'});
    cy.get('[data-testid^="table-row-entity-id-"]').should(
      'have.length.at.least',
      1,
    );
  });

  it('paginates filtered results', () => {
    cy.applyListFilters({q: pagePrefix, sort: 'Nombre', order: 'ASC'});
    cy.getByTestId('entities_page_input_id').should('have.value', '1');
    cy.getByTestId('entities_page_label_id').should('contain', 'de 2 (11)');
    cy.get('[data-testid^="table-row-entity-id-"]').should('have.length', 10);
    cy.contains(`${pagePrefix} 01`).should('be.visible');
    cy.contains(`${pagePrefix} 11`).should('not.exist');
    cy.getByTestId('entities_prev_page_id').should('be.disabled');
    cy.getByTestId('entities_next_page_id').click();
    cy.waitForListReady();
    cy.getByTestId('entities_page_input_id').should('have.value', '2');
    cy.getByTestId('entities_page_label_id').should('contain', 'de 2 (11)');
    cy.contains(`${pagePrefix} 11`).should('be.visible');
    cy.get('[data-testid^="table-row-entity-id-"]').should('have.length', 1);
    cy.getByTestId('entities_next_page_id').should('be.disabled');
    cy.getByTestId('entities_prev_page_id').click();
    cy.waitForListReady();
    cy.getByTestId('entities_page_input_id').should('have.value', '1');
    cy.getByTestId('entities_page_label_id').should('contain', 'de 2 (11)');
  });

  it('resets to the first page when searching again', () => {
    cy.applyListFilters({q: pagePrefix, sort: 'Nombre', order: 'ASC'});
    cy.getByTestId('entities_next_page_id').click();
    cy.waitForListReady();
    cy.getByTestId('entities_page_input_id').should('have.value', '2');
    cy.searchByName(pagePrefix);
    cy.getByTestId('entities_page_input_id').should('have.value', '1');
  });

  it('opens the detail from a row', () => {
    cy.searchEntity(draftName);
    cy.getByTestId(`row-entity-name-${draftId}`).click();
    cy.location('pathname').should('eq', `/entity/${draftId}`);
    cy.contains(draftName).should('be.visible');
    cy.contains('Puntaje: 5').should('be.visible');
    cy.contains('Estado: DRAFT').should('be.visible');
    cy.getByTestId('open_edit_entity_button_id').should('be.visible');
    cy.getByTestId('open_patch_entity_button_id').should('be.visible');
  });

  it('shows an error for a missing detail', () => {
    cy.visit('/entity/999999');
    cy.getByTestId('not_found_page_id').should('be.visible');
    cy.getByTestId('open_edit_entity_button_id').should('not.exist');
  });

  it('uploads and deletes an image from the detail page', () => {
    cy.visit(`/entity/${draftId}`);
    cy.getByTestId('entity_image_empty_id').should('contain', 'Sin imagen');
    cy.uploadEntityImage();
    cy.getByTestId('entity_image_preview_id').should('be.visible');
    cy.getByTestId('entity_image_delete_id').click();
    cy.getByTestId('entity_image_empty_id').should('contain', 'Sin imagen');
  });
});
