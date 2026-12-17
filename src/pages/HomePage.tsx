import { Box, Button, Container, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router';
import courseImage from '../assets/HÅl 6.jpeg';
import clubhouseImage from '../assets/Klubbhus.jpeg';
import greenImage from '../assets/Green Hål 18.jpeg';
import logoWhite from '../assets/logo-white.png';
import welcomeImage from '../assets/Hål 6 (2).jpeg';
import studioSellImage from '../assets/studio/main.jpg';
import HeroWatermark from '../components/HeroWatermark';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';

function HomePage() {
    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <SiteHeader overlay />

            <Box component="main" sx={{ flexGrow: 1 }}>
                <Box
                    component="section"
                    aria-labelledby="welcome-heading"
                    sx={{
                        bgcolor: 'primary.dark',
                        color: 'primary.contrastText',
                        minHeight: { xs: '90svh', md: '100svh' },
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                    }}
                >
                    <Box
                        aria-hidden="true"
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            background: `linear-gradient(rgba(12, 14, 13, 0.6), rgba(12, 14, 13, 0.6)), url("${welcomeImage}") center / cover no-repeat`,
                        }}
                    />
                    <Container
                        maxWidth="xl"
                        sx={{
                            position: 'relative',
                            alignSelf: 'stretch',
                            display: 'flex',
                            flexDirection: 'column',
                            pt: { xs: 15, md: 16 },
                            pb: { xs: 6, md: 9 },
                        }}
                    >
                        <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <Box
                                component="img"
                                src={logoWhite}
                                alt=""
                                sx={{ display: 'block', width: { xs: 150, md: 220 }, height: 'auto' }}
                            />
                        </Box>
                        <Typography
                            variant="overline"
                            sx={{ display: 'block', mt: 4, fontWeight: 700, letterSpacing: '0.16em' }}
                        >
                            Välkommen till
                        </Typography>
                        <Typography
                            id="welcome-heading"
                            component="h1"
                            variant="h1"
                            sx={{
                                mt: 1,
                                maxWidth: 1000,
                                fontSize: { xs: 'clamp(3rem, 12vw, 4.5rem)', md: 'clamp(4.5rem, 7vw, 8rem)' },
                                lineHeight: 0.98,
                                letterSpacing: '-0.055em',
                            }}
                        >
                            Vara-Bjertorp Golfklubb
                        </Typography>
                    </Container>
                </Box>

                <Box
                    component="section"
                    aria-labelledby="studio-promo-heading"
                    sx={{
                        bgcolor: 'primary.dark',
                        color: 'primary.contrastText',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'center',
                        position: 'relative',
                    }}
                >
                    {/* <HeroWatermark /> */}
                    <Container
                        maxWidth="xl"
                        sx={{
                            position: 'relative',
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                            alignItems: 'center',
                            gap: { xs: 5, md: 6 },
                            py: { xs: 8, md: 12 },
                        }}
                    >
                        <Box>
                            <Typography
                                variant="overline"
                                color="warning.main"
                                sx={{ fontWeight: 700, letterSpacing: '0.14em' }}
                            >
                                Upptäck vår golfstudio
                            </Typography>
                            <Typography
                                id="studio-promo-heading"
                                component="h2"
                                variant="h1"
                                sx={{
                                    mt: 2,
                                    maxWidth: '10ch',
                                    fontSize: { xs: 'clamp(3rem, 11vw, 4.5rem)', md: 'clamp(4.5rem, 6vw, 7rem)' },
                                    lineHeight: 0.98,
                                    letterSpacing: '-0.055em',
                                }}
                            >
                                Ta med golfen in.
                            </Typography>
                            <Typography sx={{ mt: 3, maxWidth: 520, color: 'grey.300', fontSize: { md: '1.2rem' } }}>
                                Träna, spela och umgås i vår studio med två Foresight Falcon-simulatorer. För dig som
                                vill utveckla spelet eller bara ha en rolig stund tillsammans.
                            </Typography>
                            <Button
                                component={RouterLink}
                                to="/studio"
                                variant="contained"
                                color="warning"
                                size="large"
                                sx={{ mt: 4, px: 4, py: 2 }}
                            >
                                Utforska studion
                            </Button>
                        </Box>
                        <Box
                            sx={{
                                position: 'relative',
                                overflow: 'hidden',
                                bgcolor: 'secondary.dark',
                                color: 'common.white',
                                p: { xs: 3, sm: 5 },
                                minHeight: { xs: 300, md: 480 },
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                                '& > *:not(img)': { position: 'relative' },
                                '&::after': {
                                    content: '""',
                                    position: 'absolute',
                                    inset: 0,
                                    background:
                                        'linear-gradient(180deg, rgba(0, 0, 0, 0.55) 0%, rgba(0, 0, 0, 0.1) 45%, rgba(0, 0, 0, 0.7) 100%)',
                                },
                            }}
                        >
                            <Box
                                component="img"
                                src={studioSellImage}
                                alt="Golfstudion med simulatorer"
                                loading="lazy"
                                sx={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                }}
                            />
                            <Typography variant="overline" sx={{ fontWeight: 700, zIndex: 1 }}>
                                Två simulatorer · Foresight Falcon
                            </Typography>
                            <Typography
                                aria-hidden="true"
                                sx={{
                                    zIndex: 1,
                                    color: 'common.white',
                                    fontSize: { xs: '7rem', md: 'clamp(8rem, 14vw, 13rem)' },
                                    fontWeight: 800,
                                    lineHeight: 1,
                                    letterSpacing: '-0.07em',
                                    my: 2,
                                }}
                            >
                                2
                            </Typography>
                            <Typography sx={{ zIndex: 1, fontWeight: 800, fontSize: { xs: '1.5rem', md: '2rem' } }}>
                                Mer golf, året runt.
                            </Typography>
                        </Box>
                    </Container>
                </Box>

                <Container maxWidth="xl" sx={{ py: { xs: 3, md: 5 } }}>
                    <Box
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', md: '1.1fr 0.9fr' },
                            bgcolor: 'primary.main',
                        }}
                    >
                        <Box
                            sx={{
                                color: 'primary.contrastText',
                                px: { xs: 3, sm: 5, lg: 8 },
                                py: { xs: 5, md: 9 },
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'flex-start',
                                justifyContent: 'center',
                            }}
                        >
                            <Typography variant="overline" sx={{ fontWeight: 700, letterSpacing: '0.15em' }}>
                                Vara-Bjertorp Golfklubb
                            </Typography>
                            <Typography component="h2" variant="h1" sx={{ mt: 3, maxWidth: '9ch' }}>
                                Mer än bara golf.
                            </Typography>
                            <Typography sx={{ mt: 3, maxWidth: 380, color: 'grey.300' }}>
                                För rundorna, samtalen och stunderna däremellan. Välkommen till VBJGK.
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                bgcolor: 'secondary.light',
                                position: 'relative',
                                overflow: 'hidden',
                                minHeight: { xs: 300, sm: 400, md: 540 },
                            }}
                        >
                            <Box
                                component="img"
                                src={courseImage}
                                alt="Golfgreen vid vattnet i kvällssol"
                                sx={{
                                    position: 'absolute',
                                    inset: 0,
                                    width: '100%',
                                    height: '100%',
                                    objectFit: 'cover',
                                }}
                            />
                            <Box
                                sx={{
                                    position: 'absolute',
                                    bottom: 24,
                                    right: 24,
                                    bgcolor: 'warning.main',
                                    color: 'warning.contrastText',
                                    px: 2,
                                    py: 1,
                                    fontSize: '0.75rem',
                                    fontWeight: 800,
                                    letterSpacing: '0.08em',
                                    transform: 'rotate(-4deg)',
                                }}
                            >
                                GOLF & GEMENSKAP
                            </Box>
                        </Box>
                    </Box>
                </Container>
                <Box
                    component="section"
                    aria-labelledby="club-heading"
                    sx={{
                        bgcolor: 'primary.main',
                        color: 'primary.contrastText',
                        mt: { xs: 3, md: 5 },
                        py: { xs: 8, md: 12 },
                    }}
                >
                    <Container maxWidth="xl">
                        <Typography
                            variant="overline"
                            color="warning.main"
                            sx={{ fontWeight: 700, letterSpacing: '0.14em' }}
                        >
                            Hos oss
                        </Typography>
                        <Typography id="club-heading" component="h2" variant="h2" sx={{ mt: 1, mb: 4 }}>
                            En plats att trivas på.
                        </Typography>
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                                gap: { xs: 4, md: 3 },
                            }}
                        >
                            <Box>
                                <Box
                                    component="img"
                                    src={greenImage}
                                    alt="Golfgreen vid en damm i kvällsljus"
                                    loading="lazy"
                                    sx={{
                                        display: 'block',
                                        width: '100%',
                                        aspectRatio: '16 / 10',
                                        objectFit: 'cover',
                                        objectPosition: 'center 70%',
                                    }}
                                />
                                <Typography component="h3" variant="h5" sx={{ mt: 2, fontWeight: 700 }}>
                                    Tid för golf
                                </Typography>
                                <Typography color="grey.300" sx={{ mt: 1, maxWidth: 500 }}>
                                    En runda med vänner, tid att öva eller bara en stund i det gröna – varje besök är
                                    ditt eget.
                                </Typography>
                            </Box>
                            <Box>
                                <Box
                                    component="img"
                                    src={clubhouseImage}
                                    alt="Klubbhuset i kvällssol"
                                    loading="lazy"
                                    sx={{ display: 'block', width: '100%', aspectRatio: '16 / 10', objectFit: 'cover' }}
                                />
                                <Typography component="h3" variant="h5" sx={{ mt: 2, fontWeight: 700 }}>
                                    Gemenskap på klubben
                                </Typography>
                                <Typography color="grey.300" sx={{ mt: 1, maxWidth: 500 }}>
                                    Golf handlar om mer än slag och score. Här finns också plats för samtal och
                                    gemenskap före och efter rundan.
                                </Typography>
                            </Box>
                        </Box>
                    </Container>
                </Box>
            </Box>

            <SiteFooter />
        </Box>
    );
}

export default HomePage;
