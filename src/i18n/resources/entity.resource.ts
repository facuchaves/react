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
        detail: {
          loading: 'Loading entity...',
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
          pageLabel: 'Page',
          pageOf: 'of {{lastPage}} ({{total}})',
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
            email: 'Enter a valid email',
            scoreInteger: 'Score must be an integer',
            scoreRange: 'Score must be between 0 and 100',
            descriptionMax: 'Description cannot exceed 500 characters',
            dueDate: 'Enter a valid date',
            status: 'Select a valid status',
            errors: 'There are errors to solve',
          },
          error: {
            generic: 'An unexpected error ocurrs ... Try it later.',
          },
        },
      },
    },
  },
  es: {
    translation: {
      entity: {
        info: 'Información de la entidad',
        id: 'ID de la entidad',
        name: 'Nombre',
        score: 'Puntaje',
        description: 'Descripción',
        active: 'Activo',
        status: 'Estado',
        dueDate: 'Fecha',
        contact: {
          email: 'Email',
          phone: 'Teléfono',
        },
        actions: 'Acciones',
        delete: {
          title: 'Eliminar entidad',
          text: '¿Seguro que querés eliminar esta entidad?',
          close: 'Cerrar',
          agree: 'Sí',
        },
        edit: {
          title: 'Editar entidad',
          action: 'Editar',
        },
        patch: {
          title: 'Edición parcial',
          action: 'Parche',
          empty: 'No hay campos modificados',
        },
        detail: {
          loading: 'Cargando entidad...',
        },
        list: {
          search: 'Buscar',
          any: 'Cualquiera',
          yes: 'Sí',
          no: 'No',
          sort: 'Ordenar',
          order: 'Sentido',
          empty: 'No se encontraron entidades',
          prev: 'Anterior',
          next: 'Siguiente',
          page: 'Página {{page}} de {{lastPage}} ({{total}})',
          pageLabel: 'Página',
          pageOf: 'de {{lastPage}} ({{total}})',
        },
        image: {
          title: 'Imagen',
          empty: 'Sin imagen',
          upload: 'Subir imagen',
          delete: 'Eliminar imagen',
        },
        add: {
          save: 'Guardar',
          cancel: 'Cancelar',
          modal: {
            title: 'Agregar entidad',
          },
          successMessage: 'Entidad agregada',
        },
        form: {
          validations: {
            required: 'Este campo es obligatorio',
            email: 'El email no es válido',
            scoreInteger: 'El puntaje debe ser un número entero',
            scoreRange: 'El puntaje debe estar entre 0 y 100',
            descriptionMax: 'La descripción no puede superar los 500 caracteres',
            dueDate: 'La fecha no es válida',
            status: 'El estado no es válido',
            errors: 'Hay errores para resolver',
          },
          error: {
            generic: 'Ocurrió un error inesperado. Probá más tarde.',
          },
        },
      },
    },
  },
};

export default entitiyResource;
