import * as React from 'react';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import AppBar from './AppBar';
import Copyright from './Copyright';
import {ColorModeContextProvider} from '../context/ColorModeContex';

const Dashboard = ({children}: {children: any}) => (
  <ColorModeContextProvider>
    <Box sx={{minHeight: '100vh', bgcolor: 'background.default'}}>
      <CssBaseline />
      <AppBar />
      <Container
        maxWidth="lg"
        sx={{
          py: {xs: 2, md: 4},
          px: {xs: 2, md: 3},
        }}>
        {children}
        <Copyright sx={{pt: 4, pb: 2}} />
      </Container>
    </Box>
  </ColorModeContextProvider>
);

export default Dashboard;
