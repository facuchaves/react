const apiUrl = () => Cypress.env('apiUrl') as string;

export type EntityFormInput = {
  name?: string;
  email?: string;
  score?: string;
  description?: string;
  phone?: string;
  dueDate?: string;
  status?: 'DRAFT' | 'ACTIVE' | 'ARCHIVED';
  active?: boolean;
};

export type SeedEntityInput = {
  name: string;
  score?: number;
  description?: string | null;
  active?: boolean;
  status?: 'DRAFT' | 'ACTIVE' | 'ARCHIVED';
  dueDate?: string | null;
  email?: string;
  phone?: string | null;
};

const fieldInput = (testId: string) => cy.get(`[data-testid="${testId}"] input`);

const pollApi = (
  check: () => Cypress.Chainable<boolean>,
  attempts = 20,
): Cypress.Chainable<boolean> =>
  check().then((done) => {
    if (done || attempts <= 1) {
      return cy.wrap(done);
    }
    return cy.wait(500).then(() => pollApi(check, attempts - 1));
  });

const listByQuery = (query: string) =>
  cy.request(`${apiUrl()}/api/resource?${query}`).then((response) => {
    const items = response.body.items ?? response.body;
    return {
      items: items as Array<{id: number; name: string}>,
      total: (response.body.total ?? items.length) as number,
    };
  });

Cypress.Commands.add('getByTestId', (value) => {
  return cy.get(`[data-testid="${value}"]`);
});

Cypress.Commands.add('waitForListReady', () => {
  cy.get('.MuiSkeleton-root').should('not.exist');
  cy.getByTestId('entities_pagination_id').should('be.visible');
});

Cypress.Commands.add('visitEntities', () => {
  cy.visit('/entities');
  cy.getByTestId('search_entity_from_test_id').should('be.visible');
  cy.waitForListReady();
});

Cypress.Commands.add('fillField', (testId: string, value: string) => {
  const input = fieldInput(testId).scrollIntoView().click({force: true});
  if (testId === 'due_date_test_id') {
    input.clear({force: true}).type(value, {force: true});
    return;
  }
  input.type(`{selectall}${value}`, {force: true});
});

Cypress.Commands.add('clearField', (testId: string) => {
  fieldInput(testId)
    .scrollIntoView()
    .click({force: true})
    .type('{selectall}{backspace}', {force: true});
});

Cypress.Commands.add('selectOption', (testId: string, option: string) => {
  cy.getByTestId(testId)
    .find('[role="combobox"]')
    .scrollIntoView()
    .click();
  cy.get('[role="listbox"]').should('be.visible');
  cy.contains('[role="option"]', option).click();
});

Cypress.Commands.add('selectSearchFilter', (label: string, option: string) => {
  cy.contains('[data-testid="search_entity_from_test_id"] label', label)
    .parent()
    .find('[role="combobox"]')
    .click({force: true});
  cy.contains('[role="option"]', option).click();
});

Cypress.Commands.add('fillEntityForm', (values: EntityFormInput) => {
  if (values.name !== undefined) {
    if (values.name === '') {
      cy.clearField('name_test_id');
    } else {
      cy.fillField('name_test_id', values.name);
    }
  }
  if (values.email !== undefined) {
    if (values.email === '') {
      cy.clearField('email_test_id');
    } else {
      cy.fillField('email_test_id', values.email);
    }
  }
  if (values.score !== undefined) {
    cy.fillField('score_test_id', values.score);
  }
  if (values.description !== undefined) {
    cy.fillField('description_test_id', values.description);
  }
  if (values.phone !== undefined) {
    cy.fillField('phone_test_id', values.phone);
  }
  if (values.status) {
    cy.selectOption('status_test_id', values.status);
  }
  if (values.dueDate !== undefined) {
    cy.fillField('due_date_test_id', values.dueDate);
  }
  if (values.active !== undefined) {
    cy.getByTestId('active_test_id')
      .find('input')
      .then(($input) => {
        if (Boolean($input.prop('checked')) !== values.active) {
          cy.wrap($input).click({force: true});
        }
      });
    cy.getByTestId('active_test_id')
      .find('input')
      .should(values.active ? 'be.checked' : 'not.be.checked');
  }
});

Cypress.Commands.add('openAddModal', () => {
  cy.getByTestId('open_add_entity_modal_button_id').click();
  cy.getByTestId('modal_add_entity_test_id').should('be.visible');
});

Cypress.Commands.add('closeAddModal', () => {
  cy.getByTestId('close_modal_add_entity_button_id').click();
  cy.get('body').then(($body) => {
    if ($body.find('[data-testid="unsaved_leave_button_id"]').length) {
      cy.getByTestId('unsaved_leave_button_id').click();
    }
  });
  cy.getByTestId('modal_add_entity_test_id').should('not.exist');
});

Cypress.Commands.add('submitAddForm', () => {
  cy.getByTestId('save_entity_button_id').click();
});

Cypress.Commands.add('addEntity', (values: EntityFormInput) => {
  cy.openAddModal();
  cy.fillEntityForm({
    email: 'cypress@example.com',
    ...values,
  });
  cy.submitAddForm();
  cy.getByTestId('modal_add_entity_test_id').should('not.exist');
  cy.getByTestId('success_alert_test_id').should('be.visible');
});

Cypress.Commands.add('searchByName', (name: string) => {
  cy.getByTestId('search_entity_name_id')
    .scrollIntoView()
    .click({force: true})
    .clear({force: true});
  if (name) {
    cy.getByTestId('search_entity_name_id').type(name, {force: true});
  }
  cy.getByTestId('search_entity_submit_id').click({force: true});
  cy.waitForListReady();
});

Cypress.Commands.add('searchEntity', (name: string) => {
  cy.searchByName(name);
  cy.contains('[data-testid^="row-entity-name-"]', name).should('be.visible');
});

Cypress.Commands.add(
  'applyListFilters',
  (filters: {
    q?: string;
    status?: string;
    active?: string;
    sort?: string;
    order?: string;
  }) => {
    if (filters.q !== undefined) {
      cy.getByTestId('search_entity_name_id')
        .scrollIntoView()
        .click({force: true})
        .clear({force: true});
      if (filters.q) {
        cy.getByTestId('search_entity_name_id').type(filters.q, {force: true});
      }
    }
    if (filters.status) {
      cy.selectSearchFilter('Estado', filters.status);
    }
    if (filters.active) {
      cy.selectSearchFilter('Activo', filters.active);
    }
    if (filters.sort) {
      cy.selectSearchFilter('Ordenar', filters.sort);
    }
    if (filters.order) {
      cy.selectSearchFilter('Sentido', filters.order);
    }
    cy.getByTestId('search_entity_submit_id').click({force: true});
    cy.waitForListReady();
  },
);

Cypress.Commands.add('findEntityIdByName', (name: string) => {
  return pollApi(() =>
    listByQuery(`q=${encodeURIComponent(name)}&limit=50`).then(({items}) =>
      items.some((entity) => entity.name === name),
    ),
  )
    .should('eq', true)
    .then(() =>
      listByQuery(`q=${encodeURIComponent(name)}&limit=50`).then(({items}) => {
        const match = items.find((entity) => entity.name === name);
        expect(match, `entity named ${name}`).to.exist;
        return match!.id;
      }),
    );
});

Cypress.Commands.add('waitForListedCount', (query: string, total: number) => {
  pollApi(() =>
    listByQuery(`q=${encodeURIComponent(query)}&limit=50`).then(
      (result) => result.total === total,
    ),
  ).should('eq', true);
});

Cypress.Commands.add('createEntityApi', (values: SeedEntityInput) => {
  return cy
    .request('POST', `${apiUrl()}/api/resource`, {
      name: values.name,
      score: values.score ?? 10,
      description: values.description ?? 'Cypress seed',
      active: values.active ?? true,
      status: values.status ?? 'DRAFT',
      dueDate: values.dueDate ?? null,
      contact: {
        email: values.email ?? 'cypress@example.com',
        phone: values.phone ?? null,
      },
    })
    .then((response) => response.body as {id: number; name: string});
});

Cypress.Commands.add('createEntityFromUi', (values: EntityFormInput) => {
  const name = values.name as string;
  cy.visitEntities();
  cy.addEntity(values);
  cy.searchEntity(name);
  return cy.findEntityIdByName(name);
});

Cypress.Commands.add('openEditFromList', (name: string) => {
  cy.visitEntities();
  cy.searchEntity(name);
  cy.findEntityIdByName(name).then((id) => {
    cy.getByTestId(`button-edit-entity-id-${id}`).click();
    cy.location('pathname').should('eq', `/entity/${id}/edit`);
    cy.get('[data-testid="name_test_id"] input').should('have.value', name);
  });
});

Cypress.Commands.add('openPatchFromList', (name: string) => {
  cy.visitEntities();
  cy.searchEntity(name);
  cy.findEntityIdByName(name).then((id) => {
    cy.getByTestId(`button-patch-entity-id-${id}`).click();
    cy.location('pathname').should('eq', `/entity/${id}/patch`);
    cy.get('[data-testid="name_test_id"] input').should('have.value', name);
  });
});

Cypress.Commands.add('saveEditForm', () => {
  cy.getByTestId('save_edit_entity_button_id').click();
});

Cypress.Commands.add('savePatchForm', () => {
  cy.getByTestId('save_patch_entity_button_id').click();
});

Cypress.Commands.add('expectFormError', (message: string) => {
  cy.getByTestId('error_message_id_0').should('contain', message);
});

Cypress.Commands.add('expectFieldError', (testId: string, message: string) => {
  cy.getByTestId(testId).should('contain', message);
});

Cypress.Commands.add('expectSaveDisabled', (testId: string) => {
  cy.getByTestId(testId).should('be.disabled');
});

Cypress.Commands.add('expectRequiredFields', () => {
  cy.getByTestId('name_test_id').find('input').focus().blur();
  cy.getByTestId('email_test_id').find('input').focus().blur();
  cy.getByTestId('name_test_id').should('contain', 'Este campo es obligatorio');
  cy.getByTestId('email_test_id').should('contain', 'Este campo es obligatorio');
});

Cypress.Commands.add('deleteEntityById', (entityToDeleteId: number) => {
  cy.getByTestId(`button-delete-entity-id-${entityToDeleteId}`).click();
  cy.getByTestId('agree_delete_entity_dialog_button').click();
});

Cypress.Commands.add('waitForEntityName', (entityId: number, name: string) => {
  pollApi(() =>
    cy
      .request(`${apiUrl()}/api/resource/${entityId}`)
      .then((response) => response.body.name === name),
  ).should('eq', true);
});

Cypress.Commands.add('waitForEntityScore', (entityId: number, score: number) => {
  pollApi(() =>
    cy
      .request(`${apiUrl()}/api/resource/${entityId}`)
      .then((response) => response.body.score === score),
  ).should('eq', true);
});

Cypress.Commands.add(
  'waitForEntityField',
  (entityId: number, field: string, value: string | number | boolean | null) => {
    pollApi(() =>
      cy.request(`${apiUrl()}/api/resource/${entityId}`).then((response) => {
        const body = response.body as Record<string, unknown>;
        if (field === 'email') {
          return (body.contact as {email: string}).email === value;
        }
        if (field === 'phone') {
          return (body.contact as {phone: string | null}).phone === value;
        }
        return body[field] === value;
      }),
    ).should('eq', true);
  },
);

Cypress.Commands.add(
  'waitUntilDeletedFromList',
  (entityId: number, name: string, attempts = 12) => {
    cy.visitEntities();
    cy.searchByName(name);
    cy.waitForListReady();
    cy.get('body').then(($body) => {
      const stillVisible =
        $body.find(`[data-testid="table-row-entity-id-${entityId}"]`).length > 0;
      if (stillVisible && attempts > 1) {
        cy.wait(500).then(() =>
          cy.waitUntilDeletedFromList(entityId, name, attempts - 1),
        );
        return;
      }
      cy.getByTestId(`table-row-entity-id-${entityId}`).should('not.exist');
    });
  },
);

Cypress.Commands.add('waitForEntityDeleted', (entityId: number, name: string) => {
  pollApi(() =>
    cy
      .request({
        url: `${apiUrl()}/api/resource/${entityId}`,
        failOnStatusCode: false,
      })
      .then((response) => response.status === 404),
  ).should('eq', true);
  pollApi(() =>
    listByQuery(`q=${encodeURIComponent(name)}&limit=10`).then(
      ({items}) => !items.some((entity) => entity.id === entityId),
    ),
  ).should('eq', true);
});

Cypress.Commands.add('deleteEntityApi', (entityId: number) => {
  cy.request({
    method: 'DELETE',
    url: `${apiUrl()}/api/resource/${entityId}`,
    failOnStatusCode: false,
  });
});

Cypress.Commands.add('cleanupEntitiesByPrefix', (prefix: string) => {
  listByQuery(`q=${encodeURIComponent(prefix)}&limit=100`).then(({items}) => {
    items
      .filter((entity) => entity.name.startsWith(prefix))
      .forEach((entity) => {
        cy.deleteEntityApi(entity.id);
      });
  });
});

Cypress.Commands.add('uploadEntityImage', (fixtureName = 'pixel.png') => {
  cy.fixture(fixtureName, 'base64').then((content) => {
    const blob = Cypress.Blob.base64StringToBlob(content, 'image/png');
    const file = new File([blob], fixtureName, {type: 'image/png'});
    const dataTransfer = new DataTransfer();
    dataTransfer.items.add(file);
    cy.getByTestId('entity_image_input_id').then(($input) => {
      const input = $input[0] as HTMLInputElement;
      input.files = dataTransfer.files;
      input.dispatchEvent(new Event('change', {bubbles: true}));
    });
  });
});

export {};
