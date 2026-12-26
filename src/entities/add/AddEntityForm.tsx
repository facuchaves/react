import React, {useEffect, useState} from 'react';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton';
import SaveIcon from '@mui/icons-material/Save';
import {useEntityDispatch} from '../../hooks/reactReduxHooks';
import {createEntity} from '../../features/entity/entitySlice';
import {getApiErrorMessages} from '../../services/apiError';
import AddEntityMethods from './AddEntityHelper';
import {
  emptyEntityForm,
  formToWritePayload,
  isFormDirty,
} from '../form/entityForm';
import EntityFormFields from '../form/EntityFormFields';
import {EntityFormValues} from '../../types/entity';
import useLeaveGuard from '../../hooks/useLeaveGuard';
import UnsavedChangesDialog from '../../components/UnsavedChangesDialog';

type Props = {
  onSuccess: () => void;
  onClose: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  bindRequestClose?: (requestClose: () => void) => void;
};

const AddEntityForm = ({
  onSuccess,
  onClose,
  onDirtyChange,
  bindRequestClose,
}: Props) => {
  const [fieldErrors, setFieldErrors] = useState({} as Record<string, string>);
  const [errorMessages, setErrorMessages] = useState([] as string[]);
  const [loading, setLoading] = useState(false);
  const [entity, setEntity] = useState<EntityFormValues>(emptyEntityForm());
  const dispatch = useEntityDispatch();
  const dirty = isFormDirty(entity, emptyEntityForm());
  const leaveGuard = useLeaveGuard(dirty, onClose);

  useEffect(() => {
    onDirtyChange?.(dirty);
  }, [dirty, onDirtyChange]);

  useEffect(() => {
    bindRequestClose?.(leaveGuard.requestLeave);
  }, [bindRequestClose, leaveGuard.requestLeave]);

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

  const handleNameChange = (name: string) => {
    validateName(name);
    setEntity({...entity, name});
  };

  const validateForm = () => {
    const [isNameValid, nameError] = AddEntityMethods().validateName(entity.name);
    const isEmailValid = Boolean(entity.contact.email);
    setFieldErrors({
      name: isNameValid ? '' : i18n.t(nameError),
      email: isEmailValid ? '' : i18n.t('entity.form.validations.required'),
    });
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
    <>
      <form onSubmit={handleSubmit} data-testid="add_entity_from_test_id">
        <Stack spacing={2}>
          <EntityFormFields
            entity={entity}
            fieldErrors={fieldErrors}
            onChange={setEntity}
            onNameChange={handleNameChange}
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
              onClick={leaveGuard.requestLeave}
              data-testid="close_modal_add_entity_button_id">
              {i18n.t<string>('entity.add.cancel')}
            </Button>
          </Stack>
        </Stack>
      </form>
      <UnsavedChangesDialog
        open={leaveGuard.open}
        onStay={leaveGuard.stay}
        onLeave={leaveGuard.leave}
      />
    </>
  );
};

export default AddEntityForm;
