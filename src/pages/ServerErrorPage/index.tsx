import React from 'react';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import {useLocation} from 'wouter';
import i18n from 'i18next';
import constants from '../../constants/router.constants';

const ServerErrorPage = () => {
  const [, setLocation] = useLocation();

  return (
    <Card variant="outlined" data-testid="server_error_page_id">
      <CardContent>
        <Typography variant="h4" sx={{mb: 1}}>
          {i18n.t<string>('common.serverError.title')}
        </Typography>
        <Typography sx={{mb: 2}}>
          {i18n.t<string>('common.serverError.body')}
        </Typography>
        <Stack direction={{xs: 'column', sm: 'row'}} spacing={1.5}>
          <Button
            variant="contained"
            data-testid="retry_server_error_button_id"
            onClick={() => window.location.reload()}>
            {i18n.t<string>('common.retry')}
          </Button>
          <Button
            variant="outlined"
            data-testid="back_to_list_button_id"
            onClick={() => setLocation(constants.router.entities)}>
            {i18n.t<string>('common.backToList')}
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default ServerErrorPage;
