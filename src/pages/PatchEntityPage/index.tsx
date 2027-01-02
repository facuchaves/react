import React, {useState} from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import {useLocation} from 'wouter';
import i18n from 'i18next';
import useEntity from '../../hooks/useEntity';
import EntityFormFields from '../../entities/form/EntityFormFields';
import {
  entityToForm,
  formToPatchPayload,
  isEmptyPatch,
  isFormDirty,
} from '../../entities/form/entityForm';
import {useHydratedEntityForm} from '../../entities/form/useHydratedEntityForm';
import {useEntityFormValidation} from '../../entities/form/useEntityFormValidation';
import {patchEntity} from '../../services/entityService';
import {
  cancelEntityFormPath,
  entityDetailPath,
} from '../../entities/navigation';
import EntityLoadState from '../EntityLoadState';
import useLeaveGuard from '../../hooks/useLeaveGuard';
import UnsavedChangesDialog from '../../components/UnsavedChangesDialog';

const translate = (key: string) => i18n.t(key);

const PatchEntityPage = ({id}: {id: string}) => {
  const entityId = parseInt(id, 10);
  const {loading, error, notFound, entity} = useEntity(entityId);
  const [, setLocation] = useLocation();
  const [form, setForm] = useHydratedEntityForm(entity);
  const validation = useEntityFormValidation(form, translate);
  const [saving, setSaving] = useState(false);
  const dirty = Boolean(
    entity && form && isFormDirty(form, entityToForm(entity)),
  );
  const leaveGuard = useLeaveGuard(dirty, () =>
    setLocation(cancelEntityFormPath(entityId)),
  );
  const canSave = validation.isValid && dirty && !saving;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!entity || !form) {
      return;
    }

    validation.touchAllFields();
    validation.clearFormErrors();

    if (!validation.isValid) {
      validation.setFormErrors([i18n.t('entity.form.validations.errors')]);
      return;
    }

    const patch = formToPatchPayload(entity, form);
    if (isEmptyPatch(patch)) {
      validation.setFormErrors([i18n.t('entity.patch.empty')]);
      return;
    }

    setSaving(true);

    try {
      await patchEntity(entityId, patch);
      setLocation(entityDetailPath(entityId));
    } catch (submitError) {
      validation.applyApiError(submitError);
    }
    setSaving(false);
  };

  return (
    <EntityLoadState
      loading={loading}
      error={error}
      notFound={notFound}
      ready={Boolean(entity && form)}>
      {entity && form ? (
        <Box sx={{maxWidth: 560, mx: 'auto'}}>
          <Typography variant="h5" sx={{mb: 2}}>
            {i18n.t<string>('entity.patch.title')}
          </Typography>
          <form onSubmit={handleSubmit} data-testid="patch_entity_form_test_id">
            <Stack spacing={2}>
              <EntityFormFields
                entity={form}
                fieldErrors={validation.fieldErrors}
                onChange={(next) => setForm(next)}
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
              <Stack direction="row" spacing={2}>
                <LoadingButton
                  loading={saving}
                  variant="contained"
                  type="submit"
                  disabled={!canSave}
                  data-testid="save_patch_entity_button_id">
                  {i18n.t<string>('entity.add.save')}
                </LoadingButton>
                <Button
                  data-testid="cancel_patch_entity_button_id"
                  onClick={leaveGuard.requestLeave}>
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
        </Box>
      ) : null}
    </EntityLoadState>
  );
};

export default PatchEntityPage;
