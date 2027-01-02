import React from 'react';
import Box from '@mui/material/Box';
import Fab from '@mui/material/Fab';
import AddIcon from '@mui/icons-material/Add';
import i18n from 'i18next';

type Props = {
  onClick: () => void;
};

const OpenAddEntityModalButton = ({onClick}: Props) => (
  <Box
    sx={{
      position: {xs: 'fixed', md: 'sticky'},
      right: {xs: 20, md: 0},
      bottom: {xs: 20, md: 16},
      display: 'flex',
      justifyContent: 'flex-end',
      mt: 2,
      zIndex: 2,
    }}>
    <Fab
      data-testid="open_add_entity_modal_button_id"
      color="primary"
      aria-label={i18n.t<string>('entity.add.modal.title')}
      variant="extended"
      onClick={onClick}>
      <AddIcon sx={{mr: 1}} />
      {i18n.t<string>('entity.add.modal.title')}
    </Fab>
  </Box>
);

export default OpenAddEntityModalButton;
