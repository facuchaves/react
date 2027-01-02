import './commands';
import {EntityFormInput, SeedEntityInput} from './commands';

declare global {
  namespace Cypress {
    interface Chainable {
      getByTestId(value: string): Chainable<JQuery<HTMLElement>>;
      visitEntities(): Chainable<void>;
      waitForListReady(): Chainable<void>;
      fillField(testId: string, value: string): Chainable<JQuery<HTMLElement>>;
      clearField(testId: string): Chainable<JQuery<HTMLElement>>;
      selectOption(testId: string, option: string): Chainable<void>;
      selectSearchFilter(label: string, option: string): Chainable<void>;
      fillEntityForm(values: EntityFormInput): Chainable<void>;
      openAddModal(): Chainable<void>;
      closeAddModal(): Chainable<void>;
      submitAddForm(): Chainable<void>;
      addEntity(values: EntityFormInput): Chainable<void>;
      searchByName(name: string): Chainable<void>;
      searchEntity(name: string): Chainable<void>;
      applyListFilters(filters: {
        q?: string;
        status?: string;
        active?: string;
        sort?: string;
        order?: string;
      }): Chainable<void>;
      findEntityIdByName(name: string): Chainable<number>;
      waitForListedCount(query: string, total: number): Chainable<void>;
      createEntityApi(values: SeedEntityInput): Chainable<{id: number; name: string}>;
      createEntityFromUi(values: EntityFormInput): Chainable<number>;
      openEditFromList(name: string): Chainable<void>;
      openPatchFromList(name: string): Chainable<void>;
      saveEditForm(): Chainable<void>;
      savePatchForm(): Chainable<void>;
      expectFormError(message: string): Chainable<void>;
      expectFieldError(testId: string, message: string): Chainable<void>;
      expectSaveDisabled(testId: string): Chainable<void>;
      expectRequiredFields(): Chainable<void>;
      deleteEntityById(entityToDeleteId: number): Chainable<void>;
      waitForEntityName(entityId: number, name: string): Chainable<void>;
      waitForEntityScore(entityId: number, score: number): Chainable<void>;
      waitForEntityField(
        entityId: number,
        field: string,
        value: string | number | boolean | null,
      ): Chainable<void>;
      waitForEntityDeleted(entityId: number, name: string): Chainable<void>;
      waitUntilDeletedFromList(
        entityId: number,
        name: string,
        attempts?: number,
      ): Chainable<void>;
      deleteEntityApi(entityId: number): Chainable<void>;
      cleanupEntitiesByPrefix(prefix: string): Chainable<void>;
      uploadEntityImage(fixtureName?: string): Chainable<void>;
    }
  }
}

export {};
