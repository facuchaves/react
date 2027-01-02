import React from 'react';
import {createTheme, ThemeProvider} from '@mui/material/styles';

const ColorModeContext = React.createContext({
  toggleColorMode: () => {},
});

export const ColorModeContextProvider = ({children}: {children: any}) => {
  const [mode, setMode] = React.useState<'light' | 'dark'>('light');
  const colorMode = React.useMemo(
    () => ({
      toggleColorMode: () => {
        setMode((prevMode) => (prevMode === 'light' ? 'dark' : 'light'));
      },
    }),
    [],
  );

  const theme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode,
          primary: {
            main: mode === 'light' ? '#215c4a' : '#8fcdb8',
          },
          background: {
            default: mode === 'light' ? '#f3efe8' : '#171c19',
            paper: mode === 'light' ? '#fffaf3' : '#222925',
          },
          text: {
            primary: mode === 'light' ? '#1d2420' : '#f3efe8',
            secondary: mode === 'light' ? '#5c675f' : '#b7c2bb',
          },
        },
        shape: {borderRadius: 16},
        typography: {
          fontFamily:
            '"Segoe UI", "Helvetica Neue", Helvetica, Arial, sans-serif',
          h4: {fontWeight: 650, letterSpacing: '-0.03em'},
          h5: {fontWeight: 650, letterSpacing: '-0.02em'},
          button: {textTransform: 'none', fontWeight: 600},
        },
        components: {
          MuiButton: {
            styleOverrides: {
              root: {borderRadius: 12, minHeight: 40},
            },
          },
          MuiPaper: {
            defaultProps: {elevation: 0},
            styleOverrides: {
              root: {backgroundImage: 'none'},
            },
          },
          MuiTextField: {
            defaultProps: {variant: 'outlined'},
          },
        },
      }),
    [mode],
  );

  return (
    <ColorModeContext.Provider value={colorMode}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ColorModeContext.Provider>
  );
};

export default ColorModeContext;
