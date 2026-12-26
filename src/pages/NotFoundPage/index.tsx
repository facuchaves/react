import React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import {useLocation} from 'wouter';
import i18n from 'i18next';
import constants from '../../constants/router.constants';

const NotFoundPage = () => {
  const [, setLocation] = useLocation();

  return (
    <Box sx={{p: 2}} data-testid="not_found_page_id">
      <Typography variant="h4" sx={{mb: 1}}>
        {i18n.t<string>('common.notFound.title')}
      </Typography>
      <Typography sx={{mb: 2}}>
        {i18n.t<string>('common.notFound.body')}
      </Typography>
      <Button
        variant="contained"
        data-testid="back_to_list_button_id"
        onClick={() => setLocation(constants.router.entities)}>
        {i18n.t<string>('common.backToList')}
      </Button>
    </Box>
  );
};

export default NotFoundPage;
