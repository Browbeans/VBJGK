import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
    palette: {
        primary: {
            main: '#252927',
            light: '#565c58',
            dark: '#181b19',
            contrastText: '#ffffff',
        },
        secondary: {
            main: '#526e7b',
            light: '#d9e5e8',
            dark: '#384f5a',
            contrastText: '#ffffff',
        },
        warning: { main: '#e78c52', light: '#f5d6c1', dark: '#a4491b', contrastText: '#252927' },
        background: {
            default: '#f7f6f3',
            paper: '#ffffff',
        },
        text: {
            primary: '#252927',
            secondary: '#646461',
        },
    },
    shape: { borderRadius: 4 },
    typography: {
        fontFamily: "'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
        h1: { fontWeight: 800, fontSize: '3.2rem', lineHeight: 0.95, letterSpacing: '-0.055em' },
        h2: { fontWeight: 700, fontSize: '1.75rem', lineHeight: 1.1, letterSpacing: '-0.035em' },
        body1: { fontSize: '1rem', lineHeight: 1.6 },
    },
    components: {
        MuiCssBaseline: {
            styleOverrides: {
                html: { scrollBehavior: 'smooth' },
                '@media (prefers-reduced-motion: reduce)': {
                    html: { scrollBehavior: 'auto' },
                },
            },
        },
        MuiButton: {
            defaultProps: { disableElevation: true },
            styleOverrides: {
                root: { textTransform: 'none', fontWeight: 700, borderRadius: 2 },
            },
        },
        MuiTypography: {
            styleOverrides: {
                h1: ({ theme }) => ({
                    [theme.breakpoints.up('md')]: { fontSize: '6rem' },
                }),
                h2: ({ theme }) => ({
                    [theme.breakpoints.up('md')]: { fontSize: '2.5rem' },
                }),
            },
        },
    },
});
