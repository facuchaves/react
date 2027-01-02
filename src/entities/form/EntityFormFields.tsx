import React from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import FormHelperText from '@mui/material/FormHelperText';
import Select from '@mui/material/Select';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import i18n from 'i18next';
import {ENTITY_STATUSES, EntityFormValues} from '../../types/entity';
import {EntityFormField} from './entityFormValidation';

type Props = {
  entity: EntityFormValues;
  fieldErrors: Record<string, string>;
  onChange: (entity: EntityFormValues) => void;
  onBlurField: (field: EntityFormField) => void;
  onFieldEdit: (field: EntityFormField) => void;
};

const fieldHelper = (message?: string) => message || ' ';

const EntityFormFields = ({
  entity,
  fieldErrors,
  onChange,
  onBlurField,
  onFieldEdit,
}: Props) => {
  const changeField = (
    field: EntityFormField,
    next: EntityFormValues,
  ) => {
    onFieldEdit(field);
    onChange(next);
  };

  return (
    <Stack spacing={2}>
      <TextField
        margin="dense"
        variant="outlined"
        name="name"
        label={i18n.t<string>('entity.name')}
        data-testid="name_test_id"
        value={entity.name}
        onChange={(event) =>
          changeField('name', {...entity, name: event.target.value})
        }
        onBlur={() => onBlurField('name')}
        error={Boolean(fieldErrors.name)}
        helperText={fieldHelper(fieldErrors.name)}
      />
      <TextField
        margin="dense"
        variant="outlined"
        name="score"
        type="number"
        label={i18n.t<string>('entity.score')}
        data-testid="score_test_id"
        value={entity.score}
        onChange={(event) =>
          changeField('score', {...entity, score: event.target.value})
        }
        onBlur={() => onBlurField('score')}
        error={Boolean(fieldErrors.score)}
        helperText={fieldHelper(fieldErrors.score)}
      />
      <TextField
        margin="dense"
        variant="outlined"
        name="description"
        label={i18n.t<string>('entity.description')}
        data-testid="description_test_id"
        value={entity.description}
        onChange={(event) =>
          changeField('description', {
            ...entity,
            description: event.target.value,
          })
        }
        onBlur={() => onBlurField('description')}
        error={Boolean(fieldErrors.description)}
        helperText={fieldHelper(fieldErrors.description)}
      />
      <FormControl error={Boolean(fieldErrors.active)}>
        <FormControlLabel
          control={
            <Switch
              checked={entity.active}
              onChange={(event) =>
                changeField('active', {
                  ...entity,
                  active: event.target.checked,
                })
              }
              onBlur={() => onBlurField('active')}
              data-testid="active_test_id"
            />
          }
          label={i18n.t<string>('entity.active')}
        />
        {fieldErrors.active ? (
          <FormHelperText>{fieldErrors.active}</FormHelperText>
        ) : null}
      </FormControl>
      <FormControl fullWidth error={Boolean(fieldErrors.status)}>
        <InputLabel>{i18n.t<string>('entity.status')}</InputLabel>
        <Select
          name="status"
          label={i18n.t<string>('entity.status')}
          value={entity.status}
          data-testid="status_test_id"
          onChange={(event) =>
            changeField('status', {
              ...entity,
              status: event.target.value as EntityFormValues['status'],
            })
          }
          onBlur={() => onBlurField('status')}>
          {ENTITY_STATUSES.map((status) => (
            <MenuItem key={status} value={status}>
              {status}
            </MenuItem>
          ))}
        </Select>
        {fieldErrors.status ? (
          <FormHelperText>{fieldErrors.status}</FormHelperText>
        ) : null}
      </FormControl>
      <TextField
        margin="dense"
        variant="outlined"
        name="dueDate"
        type="date"
        label={i18n.t<string>('entity.dueDate')}
        InputLabelProps={{shrink: true}}
        data-testid="due_date_test_id"
        value={entity.dueDate}
        onChange={(event) =>
          changeField('dueDate', {...entity, dueDate: event.target.value})
        }
        onBlur={() => onBlurField('dueDate')}
        error={Boolean(fieldErrors.dueDate)}
        helperText={fieldHelper(fieldErrors.dueDate)}
      />
      <TextField
        margin="dense"
        variant="outlined"
        name="email"
        label={i18n.t<string>('entity.contact.email')}
        data-testid="email_test_id"
        value={entity.contact.email}
        onChange={(event) =>
          changeField('email', {
            ...entity,
            contact: {...entity.contact, email: event.target.value},
          })
        }
        onBlur={() => onBlurField('email')}
        error={Boolean(fieldErrors.email)}
        helperText={fieldHelper(fieldErrors.email)}
      />
      <TextField
        margin="dense"
        variant="outlined"
        name="phone"
        label={i18n.t<string>('entity.contact.phone')}
        data-testid="phone_test_id"
        value={entity.contact.phone}
        onChange={(event) =>
          changeField('phone', {
            ...entity,
            contact: {...entity.contact, phone: event.target.value},
          })
        }
        onBlur={() => onBlurField('phone')}
        error={Boolean(fieldErrors.phone)}
        helperText={fieldHelper(fieldErrors.phone)}
      />
    </Stack>
  );
};

export default EntityFormFields;
