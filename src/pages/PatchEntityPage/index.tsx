import React, {useEffect, useState} from 'react';
import LinearProgress from '@mui/material/LinearProgress';
import Box from '@mui/material/Box';
import ErrorIcon from '@mui/icons-material/Error';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import LoadingButton from '@mui/lab/LoadingButton';
import {useLocation} from 'wouter';
import i18n from 'i18next';
import useEntity from '../../hooks/useEntity';
import EntityFormFields from '../../entities/form/EntityFormFields';
import {
  emptyEntityForm,
  entityToForm,
  formToPatchPayload,
  isEmptyPatch,
} from '../../entities/form/entityForm';
import {patchEntity} from '../../services/entityService';
import {getApiErrorMessages} from '../../services/apiError';
import constants from '../../constants/router.constants';
import {EntityFormValues} from '../../types/entity';
import AddEntityMethods from '../../entities/add/AddEntityHelper';

const PatchEntityPage = ({id}: {id: string}) => {
  const entityId = parseInt(id, 10);
  const {loading, error, entity} = useEntity(entityId);
  const [, setLocation] = useLocation();
  const [form, setForm] = useState<EntityFormValues>(emptyEntityForm());
  const [fieldErrors, setFieldErrors] = useState({} as Record<string, string>);
  const [errorMessages, setErrorMessages] = useState([] as string[]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (entity) {
      setForm(entityToForm(entity));
    }
  }, [entity]);

  if (loading) {
    return (
      <Box sx={{width: '100%'}}>
        <LinearProgress />
      </Box>
    );
  }

  if (error || !entity) return <ErrorIcon />;

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaving(true);
    setErrorMessages([]);

    const [isNameValid, nameError] = AddEntityMethods().validateName(form.name);
    if (!isNameValid || !form.contact.email) {
      setFieldErrors({
        name: isNameValid ? '' : i18n.t(nameError),
        email: form.contact.email
          ? ''
          : i18n.t('entity.form.validations.required'),
      });
      setErrorMessages([i18n.t('entity.form.validations.errors')]);
      setSaving(false);
      return;
    }

    const patch = formToPatchPayload(entity, form);
    if (isEmptyPatch(patch)) {
      setErrorMessages([i18n.t('entity.patch.empty')]);
      setSaving(false);
      return;
    }

    try {
      await patchEntity(entityId, patch);
      setLocation(`${constants.router.entity_prefix}${entityId}`);
    } catch (submitError) {
      setErrorMessages(getApiErrorMessages(submitError));
    }
    setSaving(false);
  };

  return (
    <Box sx={{maxWidth: 480, p: 2}}>
      <Typography variant="h5" sx={{mb: 2}}>
        {i18n.t<string>('entity.patch.title')}
      </Typography>
      <form onSubmit={handleSubmit} data-testid="patch_entity_form_test_id">
        <Stack spacing={2}>
          <EntityFormFields
            entity={form}
            fieldErrors={fieldErrors}
            onChange={setForm}
            onNameChange={(name) => setForm({...form, name})}
          />
          {errorMessages.map((errorMessage, index) => (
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
              data-testid="save_patch_entity_button_id">
              {i18n.t<string>('entity.add.save')}
            </LoadingButton>
            <Button
              onClick={() =>
                setLocation(`${constants.router.entity_prefix}${entityId}`)
              }>
              {i18n.t<string>('entity.add.cancel')}
            </Button>
          </Stack>
        </Stack>
      </form>
    </Box>
  );
};

export default PatchEntityPage;
