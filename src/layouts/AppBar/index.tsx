import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import i18n from 'i18next';
import {useLocation} from 'wouter';
import ToggleColorMode from '../ToggleColorMode';
import constants from '../../constants/router.constants';

const AppTopBar = () => {
  const [, setLocation] = useLocation();

  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        borderBottom: 1,
        borderColor: 'divider',
        bgcolor: 'background.default',
        backdropFilter: 'blur(12px)',
      }}>
      <Toolbar sx={{gap: 1.5, minHeight: {xs: 64, md: 72}}}>
        <ButtonBase
          onClick={() => setLocation(constants.router.entities)}
          sx={{
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            borderRadius: 2,
            textAlign: 'left',
            flexGrow: 1,
          }}>
          <Box
            sx={{
              width: 36,
              height: 36,
              borderRadius: 2,
              bgcolor: 'primary.main',
              color: 'primary.contrastText',
              display: 'grid',
              placeItems: 'center',
              fontWeight: 700,
            }}>
            E
          </Box>
          <Box>
            <Typography variant="h6" sx={{lineHeight: 1.1}}>
              {i18n.t<string>('sidebar.entities')}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {i18n.t<string>('appbar.dashboard')}
            </Typography>
          </Box>
        </ButtonBase>
        <ToggleColorMode />
      </Toolbar>
    </AppBar>
  );
};

export default AppTopBar;
