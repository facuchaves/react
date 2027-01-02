import React, {useEffect, useState} from 'react';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import LoadingButton from '@mui/lab/LoadingButton';
import SaveIcon from '@mui/icons-material/Save';
import {useEntityDispatch} from '../../hooks/reactReduxHooks';
import {createEntity} from '../../features/entity/entitySlice';
import {
  emptyEntityForm,
  formToWritePayload,
  isFormDirty,
} from '../form/entityForm';
import EntityFormFields from '../form/EntityFormFields';
import {useEntityFormValidation} from '../form/useEntityFormValidation';
import {EntityFormValues} from '../../types/entity';
import useLeaveGuard from '../../hooks/useLeaveGuard';
import UnsavedChangesDialog from '../../components/UnsavedChangesDialog';

type Props = {
  onSuccess: () => void;
  onClose: () => void;
  onDirtyChange?: (dirty: boolean) => void;
  bindRequestClose?: (requestClose: () => void) => void;
};

const translate = (key: string) => i18n.t(key);

const AddEntityForm = ({
  onSuccess,
  onClose,
  onDirtyChange,
  bindRequestClose,
}: Props) => {
  const [loading, setLoading] = useState(false);
  const [entity, setEntity] = useState<EntityFormValues>(emptyEntityForm());
  const validation = useEntityFormValidation(entity, translate);
  const dispatch = useEntityDispatch();
  const dirty = isFormDirty(entity, emptyEntityForm());
  const leaveGuard = useLeaveGuard(dirty, onClose);
  const canSave = validation.isValid && !loading;

  useEffect(() => {
    onDirtyChange?.(dirty);
  }, [dirty, onDirtyChange]);

  useEffect(() => {
    bindRequestClose?.(leaveGuard.requestLeave);
  }, [bindRequestClose, leaveGuard.requestLeave]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    validation.touchAllFields();
    validation.clearFormErrors();

    if (!validation.isValid) {
      validation.setFormErrors([i18n.t('entity.form.validations.errors')]);
      return;
    }

    setLoading(true);

    try {
      await dispatch(createEntity(formToWritePayload(entity))).unwrap();
      onSuccess();
      onClose();
    } catch (error) {
      validation.applyApiError(error);
    }
    setLoading(false);
  };

  return (
    <>
      <form onSubmit={handleSubmit} data-testid="add_entity_from_test_id">
        <Stack spacing={2}>
          <EntityFormFields
            entity={entity}
            fieldErrors={validation.fieldErrors}
            onChange={setEntity}
            onBlurField={validation.touchField}
            onFieldEdit={validation.clearApiFieldError}
          />

          {validation.formErrors.map((errorMessage, index) => (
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
              disabled={!canSave}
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
