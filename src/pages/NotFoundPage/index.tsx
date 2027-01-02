import React from 'react';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';
import {useLocation} from 'wouter';
import i18n from 'i18next';
import constants from '../../constants/router.constants';

const NotFoundPage = () => {
  const [, setLocation] = useLocation();

  return (
    <Card variant="outlined" data-testid="not_found_page_id">
      <CardContent>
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
      </CardContent>
    </Card>
  );
};

export default NotFoundPage;
