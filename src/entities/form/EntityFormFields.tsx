import React from 'react';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import i18n from 'i18next';
import {ENTITY_STATUSES, EntityFormValues} from '../../types/entity';

type Props = {
  entity: EntityFormValues;
  fieldErrors: Record<string, string>;
  onChange: (entity: EntityFormValues) => void;
  onNameChange: (name: string) => void;
};

const EntityFormFields = ({
  entity,
  fieldErrors,
  onChange,
  onNameChange,
}: Props) => (
  <Stack spacing={2}>
    <TextField
      margin="dense"
      variant="outlined"
      name="name"
      label={i18n.t<string>('entity.name')}
      data-testid="name_test_id"
      value={entity.name}
      onChange={(event) => onNameChange(event.target.value)}
      error={Boolean(fieldErrors.name)}
      helperText={fieldErrors.name || ' '}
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
        onChange({...entity, score: Number(event.target.value)})
      }
    />
    <TextField
      margin="dense"
      variant="outlined"
      name="description"
      label={i18n.t<string>('entity.description')}
      data-testid="description_test_id"
      value={entity.description}
      onChange={(event) => onChange({...entity, description: event.target.value})}
    />
    <FormControlLabel
      control={
        <Switch
          checked={entity.active}
          onChange={(event) =>
            onChange({...entity, active: event.target.checked})
          }
          data-testid="active_test_id"
        />
      }
      label={i18n.t<string>('entity.active')}
    />
    <FormControl fullWidth>
      <InputLabel>{i18n.t<string>('entity.status')}</InputLabel>
      <Select
        name="status"
        label={i18n.t<string>('entity.status')}
        value={entity.status}
        data-testid="status_test_id"
        onChange={(event) =>
          onChange({
            ...entity,
            status: event.target.value as EntityFormValues['status'],
          })
        }>
        {ENTITY_STATUSES.map((status) => (
          <MenuItem key={status} value={status}>
            {status}
          </MenuItem>
        ))}
      </Select>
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
      onChange={(event) => onChange({...entity, dueDate: event.target.value})}
    />
    <TextField
      margin="dense"
      variant="outlined"
      name="email"
      label={i18n.t<string>('entity.contact.email')}
      data-testid="email_test_id"
      value={entity.contact.email}
      onChange={(event) =>
        onChange({
          ...entity,
          contact: {...entity.contact, email: event.target.value},
        })
      }
      error={Boolean(fieldErrors.email)}
      helperText={fieldErrors.email || ' '}
    />
    <TextField
      margin="dense"
      variant="outlined"
      name="phone"
      label={i18n.t<string>('entity.contact.phone')}
      data-testid="phone_test_id"
      value={entity.contact.phone}
      onChange={(event) =>
        onChange({
          ...entity,
          contact: {...entity.contact, phone: event.target.value},
        })
      }
    />
  </Stack>
);

export default EntityFormFields;
