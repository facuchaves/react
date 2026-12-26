import React, {useState} from 'react';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select from '@mui/material/Select';
import FormControlLabel from '@mui/material/FormControlLabel';
import Switch from '@mui/material/Switch';
import LoadingButton from '@mui/lab/LoadingButton';
import SaveIcon from '@mui/icons-material/Save';
import {useEntityDispatch} from '../../hooks/reactReduxHooks';
import {createEntity} from '../../features/entity/entitySlice';
import {getApiErrorMessages} from '../../services/apiError';
import AddEntityMethods from './AddEntityHelper';
import {emptyEntityForm, formToWritePayload} from '../form/entityForm';
import {ENTITY_STATUSES, EntityFormValues} from '../../types/entity';

type Props = {
  onSuccess: () => void;
  onClose: () => void;
};

const AddEntityForm = ({onSuccess, onClose}: Props) => {
  const [fieldErrors, setFieldErrors] = useState({} as Record<string, string>);
  const [errorMessages, setErrorMessages] = useState([] as string[]);
  const [loading, setLoading] = useState(false);
  const [entity, setEntity] = useState<EntityFormValues>(emptyEntityForm());
  const dispatch = useEntityDispatch();

  const validateName = (name: string) => {
    const [isValid, errorMessageKeys] = AddEntityMethods().validateName(name);
    if (isValid) {
      const nextErrors = {...fieldErrors};
      delete nextErrors.name;
      setFieldErrors(nextErrors);
    } else {
      setFieldErrors({...fieldErrors, name: i18n.t(errorMessageKeys)});
    }
    return isValid;
  };

  const validateEmail = (email: string) => {
    if (email) {
      const nextErrors = {...fieldErrors};
      delete nextErrors.email;
      setFieldErrors(nextErrors);
      return true;
    }
    setFieldErrors({
      ...fieldErrors,
      email: i18n.t('entity.form.validations.required'),
    });
    return false;
  };

  const handleNameChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    validateName(event.target.value);
    setEntity({...entity, name: event.target.value});
  };

  const validateForm = () => {
    const isNameValid = validateName(entity.name);
    const isEmailValid = validateEmail(entity.contact.email);
    return isNameValid && isEmailValid;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setErrorMessages([]);

    if (!validateForm()) {
      setErrorMessages([i18n.t('entity.form.validations.errors')]);
      setLoading(false);
      return;
    }

    try {
      await dispatch(createEntity(formToWritePayload(entity))).unwrap();
      onSuccess();
      onClose();
    } catch (error) {
      setErrorMessages(
        Array.isArray(error) ? error.map(String) : getApiErrorMessages(error),
      );
    }
    setLoading(false);
  };

  return (
    <form onSubmit={handleSubmit} data-testid="add_entity_from_test_id">
      <Stack spacing={2}>
        <TextField
          margin="dense"
          variant="outlined"
          name="name"
          label={i18n.t<string>('entity.name')}
          data-testid="name_test_id"
          value={entity.name}
          onChange={handleNameChange}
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
            setEntity({...entity, score: Number(event.target.value)})
          }
        />
        <TextField
          margin="dense"
          variant="outlined"
          name="description"
          label={i18n.t<string>('entity.description')}
          data-testid="description_test_id"
          value={entity.description}
          onChange={(event) =>
            setEntity({...entity, description: event.target.value})
          }
        />
        <FormControlLabel
          control={
            <Switch
              checked={entity.active}
              onChange={(event) =>
                setEntity({...entity, active: event.target.checked})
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
              setEntity({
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
          onChange={(event) =>
            setEntity({...entity, dueDate: event.target.value})
          }
        />
        <TextField
          margin="dense"
          variant="outlined"
          name="email"
          label={i18n.t<string>('entity.contact.email')}
          data-testid="email_test_id"
          value={entity.contact.email}
          onChange={(event) =>
            setEntity({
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
            setEntity({
              ...entity,
              contact: {...entity.contact, phone: event.target.value},
            })
          }
        />

        {errorMessages.map((errorMessage, index) => (
          <Typography
            key={errorMessage}
            data-testid={`error_message_id_${index}`}>
            {errorMessage}
          </Typography>
        ))}

        <Stack spacing={2} direction="row">
          <LoadingButton
            size="small"
            loading={loading}
            loadingPosition="start"
            startIcon={<SaveIcon />}
            variant="contained"
            type="submit"
            data-testid="save_entity_button_id">
            {i18n.t<string>('entity.add.save')}
          </LoadingButton>
          <Button
            variant="text"
            onClick={onClose}
            data-testid="close_modal_add_entity_button_id">
            {i18n.t<string>('entity.add.cancel')}
          </Button>
        </Stack>
      </Stack>
    </form>
  );
};

export default AddEntityForm;
