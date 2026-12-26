import React from 'react';
import Box from '@mui/material/Box';
import LinearProgress from '@mui/material/LinearProgress';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
import NotFoundPage from './NotFoundPage';
import ServerErrorPage from './ServerErrorPage';

type Props = {
  loading: boolean;
  error: boolean;
  notFound: boolean;
  ready: boolean;
  children: React.ReactNode;
};

const EntityLoadState = ({
  loading,
  error,
  notFound,
  ready,
  children,
}: Props) => {
  if (loading || (!error && !notFound && !ready)) {
    return (
      <Box sx={{width: '100%'}} data-testid="entity_loading_id">
        <LinearProgress />
        <Typography sx={{mt: 1}}>
          {i18n.t<string>('entity.detail.loading')}
        </Typography>
      </Box>
    );
  }

  if (notFound) {
    return <NotFoundPage />;
  }

  if (error || !ready) {
    return <ServerErrorPage />;
  }

  return <>{children}</>;
};

export default EntityLoadState;
