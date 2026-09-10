import { createTheme } from '@mui/material'

export const createStudioTheme = (mode) => createTheme({
  palette: {
    mode,
    primary: { main: mode === 'light' ? '#9f5f86' : '#e3a9c9' },
    secondary: { main: mode === 'light' ? '#6f5a7e' : '#c5add4' },
    background: { default: mode === 'light' ? '#faf7f9' : '#171318', paper: mode === 'light' ? '#fff' : '#211b22' },
    success: { main: '#4f8a70' }, warning: { main: '#b7793f' },
  },
  shape: { borderRadius: 16 },
  typography: { fontFamily: 'Inter, system-ui, sans-serif', h4: { letterSpacing: '-0.035em', fontSize: 'clamp(1.65rem, 6vw, 2.125rem)' }, button: { textTransform: 'none', fontWeight: 750 } },
  components: {
    MuiCard: { styleOverrides: { root: { backgroundImage: 'none' } } },
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { minHeight: 44, borderRadius: 12 } } },
    MuiBottomNavigationAction: { styleOverrides: { root: { minWidth: 48, paddingInline: 2 } } },
  },
})
