import { useState } from 'react';
import {
    Box,
    Container,
    Drawer,
    IconButton,
    Link,
    List,
    ListItemButton,
    ListItemText,
    Stack,
    SvgIcon,
    Typography,
    useMediaQuery,
} from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router';

function MobileMenu({ overlay }: { overlay: boolean }) {
    const [menuOpen, setMenuOpen] = useState(false);
    const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

    return (
        <>
            <IconButton
                aria-label="Öppna meny"
                aria-haspopup="dialog"
                aria-expanded={menuOpen}
                aria-controls={menuOpen ? 'mobile-menu' : undefined}
                onClick={() => setMenuOpen(true)}
                color={overlay ? 'inherit' : 'default'}
            >
                <SvgIcon aria-hidden="true">
                    <path d="M3 6h18v2H3zm0 5h18v2H3zm0 5h18v2H3z" />
                </SvgIcon>
            </IconButton>
            <Drawer
                anchor="right"
                open={menuOpen}
                onClose={() => setMenuOpen(false)}
                transitionDuration={reduceMotion ? 0 : undefined}
                slotProps={{
                    paper: {
                        id: 'mobile-menu',
                        'aria-label': 'Huvudmeny',
                        sx: { width: '100vw', bgcolor: 'background.paper' },
                    },
                }}
            >
                <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ px: 3, py: 2 }}>
                    <Typography sx={{ fontWeight: 900, fontSize: '1.4rem', letterSpacing: '-0.06em' }}>
                        VBJGK.
                    </Typography>
                    <IconButton aria-label="Stäng meny" onClick={() => setMenuOpen(false)}>
                        <SvgIcon aria-hidden="true">
                            <path d="M18.3 7.1 16.9 5.7 12 10.6 7.1 5.7 5.7 7.1l4.9 4.9-4.9 4.9 1.4 1.4 4.9-4.9 4.9 4.9 1.4-1.4-4.9-4.9z" />
                        </SvgIcon>
                    </IconButton>
                </Stack>
                <Box component="nav" aria-label="Huvudmeny" sx={{ px: 3 }}>
                    <Typography
                        color="text.secondary"
                        sx={{ py: 2, fontWeight: 600, borderBottom: 1, borderColor: 'divider' }}
                    >
                        Upptäck VBJGK
                    </Typography>
                    <List disablePadding>
                        {[
                            { label: 'Startsida', path: '/' },
                            { label: 'Studio', path: '/studio' },
                        ].map(item => (
                            <ListItemButton
                                key={item.path}
                                component={RouterLink}
                                to={item.path}
                                onClick={() => setMenuOpen(false)}
                                sx={{ px: 0, py: 1.5, minHeight: 56 }}
                            >
                                <ListItemText
                                    primary={item.label}
                                    slotProps={{ primary: { sx: { fontWeight: 600, fontSize: '1.125rem' } } }}
                                />
                                <SvgIcon aria-hidden="true">
                                    <path d="m9.3 5.3 6.7 6.7-6.7 6.7-1.4-1.4 5.3-5.3-5.3-5.3z" />
                                </SvgIcon>
                            </ListItemButton>
                        ))}
                    </List>
                </Box>
            </Drawer>
        </>
    );
}

interface SiteHeaderProps {
    // Transparent header with light text, meant to sit on top of a dark hero image
    overlay?: boolean;
}

export default function SiteHeader({ overlay = false }: SiteHeaderProps) {
    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up('md'));
    const textColor = overlay ? 'common.white' : 'text.primary';

    return (
        <Box
            component="header"
            sx={
                overlay
                    ? {
                          position: 'absolute',
                          top: 0,
                          left: 0,
                          right: 0,
                          zIndex: 10,
                          color: 'common.white',
                          borderBottom: '1px solid rgba(255, 255, 255, 0.2)',
                      }
                    : { borderBottom: 1, borderColor: 'divider', bgcolor: 'background.default' }
            }
        >
            <Container maxWidth="xl">
                <Stack direction="row" alignItems="center" justifyContent="space-between" gap={2} sx={{ py: 2 }}>
                    <Link
                        component={RouterLink}
                        to="/"
                        aria-label="VBJGK startsida"
                        color={textColor}
                        underline="none"
                        sx={{
                            fontWeight: 900,
                            fontSize: '1.4rem',
                            letterSpacing: '-0.06em',
                        }}
                    >
                        <Box component="span">
                            VBJGK
                            <Box component="span" sx={{ color: overlay ? 'common.white' : 'secondary.main' }}>
                                .
                            </Box>
                        </Box>
                    </Link>
                    <Stack
                        component="nav"
                        aria-label="Huvudmeny"
                        direction="row"
                        alignItems="center"
                        spacing={3}
                        sx={{ display: { xs: 'none', md: 'flex' } }}
                    >
                        <Link component={RouterLink} to="/" color={textColor} underline="none" sx={{ fontWeight: 700 }}>
                            Startsida
                        </Link>
                        <Link
                            component={RouterLink}
                            to="/studio"
                            color={textColor}
                            underline="none"
                            sx={{ fontWeight: 700 }}
                        >
                            Studio
                        </Link>
                    </Stack>
                    {!isDesktop && <MobileMenu overlay={overlay} />}
                </Stack>
            </Container>
        </Box>
    );
}
