import React, {useState} from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
import {Entity} from '../../types/entity';
import {
  deleteEntityImage,
  uploadEntityImage,
} from '../../services/entityService';
import {getApiErrorMessages} from '../../services/apiError';

type Props = {
  entity: Entity;
  onChange: (entity: Entity) => void;
};

const EntityImagePanel = ({entity, onChange}: Props) => {
  const [errorMessages, setErrorMessages] = useState([] as string[]);
  const [busy, setBusy] = useState(false);

  const handleFileChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) {
      return;
    }

    setBusy(true);
    setErrorMessages([]);
    try {
      onChange(await uploadEntityImage(entity.id, file));
    } catch (error) {
      setErrorMessages(getApiErrorMessages(error));
    }
    setBusy(false);
  };

  const handleDelete = async () => {
    setBusy(true);
    setErrorMessages([]);
    try {
      onChange(await deleteEntityImage(entity.id));
    } catch (error) {
      setErrorMessages(getApiErrorMessages(error));
    }
    setBusy(false);
  };

  return (
    <Card variant="outlined" data-testid="entity_image_panel_id">
      <CardContent>
      <Typography variant="h6">
        {i18n.t<string>('entity.image.title')}
      </Typography>
      {entity.imageUrl ? (
        <Box
          component="img"
          src={entity.imageUrl}
          alt={entity.name}
          data-testid="entity_image_preview_id"
          sx={{maxWidth: 240, display: 'block', my: 1}}
        />
      ) : (
        <Typography data-testid="entity_image_empty_id">
          {i18n.t<string>('entity.image.empty')}
        </Typography>
      )}
      <Stack direction="row" spacing={2} sx={{mt: 1}}>
        <Button variant="contained" component="label" disabled={busy}>
          {i18n.t<string>('entity.image.upload')}
          <input
            hidden
            type="file"
            accept="image/*"
            data-testid="entity_image_input_id"
            onChange={handleFileChange}
          />
        </Button>
        {entity.imageUrl ? (
          <Button
            variant="outlined"
            disabled={busy}
            data-testid="entity_image_delete_id"
            onClick={handleDelete}>
            {i18n.t<string>('entity.image.delete')}
          </Button>
        ) : null}
      </Stack>
      {errorMessages.map((errorMessage, index) => (
        <Typography
          key={errorMessage}
          data-testid={`error_message_id_${index}`}>
          {errorMessage}
        </Typography>
      ))}
      </CardContent>
    </Card>
  );
};

export default EntityImagePanel;
