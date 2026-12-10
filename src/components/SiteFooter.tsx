import { Box, Container, Stack, Typography } from '@mui/material';
import logo from '../assets/logo-white.png';

export default function SiteFooter() {
    return (
        <Box component="footer" sx={{ bgcolor: 'primary.main', color: 'primary.contrastText', py: 4 }}>
            <Container maxWidth="xl">
                <Stack direction="row" alignItems="center" spacing={2.5}>
                    <Box component="img" src={logo} alt="" sx={{ width: 72, height: 'auto' }} />
                    <Typography variant="body2">Vara-Bjertorp Golfklubb · VBJGK</Typography>
                </Stack>
            </Container>
        </Box>
    );
}
