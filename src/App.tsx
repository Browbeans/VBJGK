import { useEffect } from 'react';
import { Box, Button, Container, Typography } from '@mui/material';
import { Link, Route, Routes, useLocation, useNavigationType } from 'react-router';
import HomePage from './pages/HomePage';
import StudioPage from './pages/StudioPage';

function App() {
    const { pathname, hash } = useLocation();
    const navigationType = useNavigationType();

    useEffect(() => {
        if (navigationType === 'PUSH' && !hash) {
            window.scrollTo({ top: 0, behavior: 'instant' });
        }
    }, [pathname, hash, navigationType]);

    return (
        <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/studio" element={<StudioPage />} />
            <Route
                path="*"
                element={
                    <Container component="main" maxWidth="xl">
                        <Box sx={{ py: { xs: 8, md: 12 } }}>
                            <Typography component="h1" variant="h2">
                                Sidan kunde inte hittas.
                            </Typography>
                            <Typography color="text.secondary" sx={{ mt: 2 }}>
                                Sidan du söker finns inte.
                            </Typography>
                            <Button component={Link} to="/" variant="contained" sx={{ mt: 3 }}>
                                Till startsidan
                            </Button>
                        </Box>
                    </Container>
                }
            />
        </Routes>
    );
}

export default App;
