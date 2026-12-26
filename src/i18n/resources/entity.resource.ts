const entitiyResource = {
  en: {
    translation: {
      entity: {
        info: 'Entity Info',
        id: 'Entity ID',
        name: 'Name',
        score: 'Score',
        description: 'Description',
        active: 'Active',
        status: 'Status',
        dueDate: 'Due date',
        contact: {
          email: 'Email',
          phone: 'Phone',
        },
        actions: 'Actions',
        delete: {
          title: 'Delete entity',
          text: 'Are you sure you want to delete this entity ?',
          close: 'Close',
          agree: 'Yes',
        },
        edit: {
          title: 'Edit entity',
          action: 'Edit',
        },
        patch: {
          title: 'Patch entity',
          action: 'Patch',
          empty: 'No fields changed',
        },
        list: {
          search: 'Search',
          any: 'Any',
          yes: 'Yes',
          no: 'No',
          sort: 'Sort',
          order: 'Order',
          empty: 'No entities found',
          prev: 'Previous',
          next: 'Next',
          page: 'Page {{page}} of {{lastPage}} ({{total}})',
        },
        image: {
          title: 'Image',
          empty: 'No image',
          upload: 'Upload image',
          delete: 'Delete image',
        },
        add: {
          save: 'Save',
          cancel: 'Cancel',
          modal: {
            title: 'Add entity',
          },
          successMessage: 'Entity added',
        },
        form: {
          validations: {
            required: 'This field is required',
            errors: 'There are errors to solve',
          },
          error: {
            generic: 'An unexpected error ocurrs ... Try it later.',
          },
        },
      },
    },
  },
};

export default entitiyResource;
