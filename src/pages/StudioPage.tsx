import { keyframes } from '@emotion/react';
import { Box, Button, Container, Typography } from '@mui/material';
import { useState } from 'react';
import falconStudioImage from '../assets/studio/falcon.jpg';
import falconImage from '../assets/studio/falcon.webp';
import heroImage from '../assets/studio/main.jpg';
import sim1Image from '../assets/studio/sim1.jpg';
import sideImage from '../assets/studio/side.jpg';
import BookingModal from '../components/BookingModal';
import InfoCard from '../components/InfoCard';
import SiteFooter from '../components/SiteFooter';
import SiteHeader from '../components/SiteHeader';

const rise = keyframes({
    from: { opacity: 0, transform: 'translateY(16px)' },
    to: { opacity: 1, transform: 'translateY(0)' },
});

const information = [
    { title: 'Bokning', text: 'Boka en tid i någon av våra simulatorer.', opensBooking: true },
    {
        title: 'Konferens',
        text: 'Samla teamet eller föreningen i vår golfstudio. Med två simulatorer, lounge och pentry passar den för konferenser och kick-offs. Hör av dig så skräddarsyr vi ett upplägg.',
        mailto: {
            address: 'info@vara-bjertorpgk.se',
            subject: 'Förfrågan om konferens i golfstudion',
        },
    },
    {
        title: 'Medlemskap',
        text: (
            <>
                <Box component="ul" sx={{ m: 0, pl: 2.5, '& li + li': { mt: 1 } }}>
                    <li>
                        <strong>1 000 kr</strong> – Seniorpass för aktiv fullvärdig medlem; fritt spel till 31/12-2027.
                    </li>
                    <li>
                        <strong>800 kr</strong> – Juniorpass för aktiv fullvärdig medlem; fritt spel till 31/12-2027.
                    </li>
                    <li>
                        <strong>2 500 kr/år</strong> – För icke fullvärdig/ej aktiv medlem, medlem i annan klubb eller
                        icke-golfare.
                    </li>
                    <li>
                        <strong>250 kr/timme</strong> – Vardagar dagtid; bokning och betalning i Sweetspot.
                    </li>
                    <li>
                        <strong>300 kr/timme</strong> – Kvällar och helger; bokning och betalning i Sweetspot.
                    </li>
                    <li>
                        <strong>100 kr/timme</strong> – Icke-medlem som spelar med bokande medlem; betalas via Swish på
                        plats.
                    </li>
                </Box>
                <Typography component="p" sx={{ mt: 1.5, mb: 0 }}>
                    Medlemspassen gäller till 31/12-2027 oavsett köpdag. Aktiva fullvärdiga medlemmar kan boka en gång
                    per dag och ha högst två kommande bokningar.
                </Typography>
            </>
        ),
    },
];

const galleryImages = [
    { src: sideImage, alt: 'Spelare slår ett slag i en av studions simulatorer' },
    { src: sim1Image, alt: 'Simulatorbås med Foresight-skärm och utslagsmatta' },
];

export default function StudioPage() {
    const [bookingOpen, setBookingOpen] = useState(false);

    return (
        <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            <SiteHeader overlay />
            <Box component="main" sx={{ flexGrow: 1 }}>
                <Box
                    component="section"
                    aria-labelledby="studio-heading"
                    sx={{
                        bgcolor: 'primary.dark',
                        color: 'primary.contrastText',
                        minHeight: { xs: '80svh', md: '100svh' },
                        position: 'relative',
                        overflow: 'hidden',
                        display: 'flex',
                        alignItems: 'flex-end',
                    }}
                >
                    <Box
                        aria-hidden="true"
                        sx={{
                            position: 'absolute',
                            inset: 0,
                            background: `linear-gradient(rgba(12, 14, 13, 0.7), rgba(12, 14, 13, 0.7)), url(${heroImage}) center / cover no-repeat`,
                        }}
                    />
                    <Container maxWidth="xl" sx={{ position: 'relative', py: { xs: 7, md: 10 } }}>
                        <Box
                            sx={{
                                maxWidth: 850,
                                animation: `${rise} 650ms ease-out both`,
                                '@media (prefers-reduced-motion: reduce)': { animation: 'none' },
                            }}
                        >
                            <Typography variant="overline" sx={{ fontWeight: 700, letterSpacing: '0.16em' }}>
                                VBJGK · Golfstudio
                            </Typography>
                            <Typography
                                id="studio-heading"
                                component="h1"
                                variant="h1"
                                sx={{
                                    mt: 2,
                                    fontSize: { xs: 'clamp(3.5rem, 14vw, 5rem)', md: 'clamp(6rem, 9vw, 9rem)' },
                                }}
                            >
                                Golf på ditt sätt.
                            </Typography>
                            <Typography sx={{ mt: 3, maxWidth: 520, fontSize: { xs: '1rem', md: '1.2rem' } }}>
                                Två simulatorer. En plats för träning, spel och gemenskap.
                            </Typography>
                            <Button
                                onClick={() => setBookingOpen(true)}
                                variant="contained"
                                color="warning"
                                size="large"
                                sx={{ mt: 4, px: 3, py: 1.5 }}
                            >
                                Boka din tid nu
                            </Button>
                        </Box>
                    </Container>
                </Box>

                <Container maxWidth="xl" sx={{ py: { xs: 8, md: 12 } }}>
                    <Box
                        component="section"
                        aria-labelledby="falcon-heading"
                        sx={{
                            display: 'grid',
                            gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
                            gap: { xs: 4, md: 8 },
                            alignItems: 'center',
                        }}
                    >
                        <Box>
                            <Typography
                                variant="overline"
                                color="secondary.main"
                                sx={{ fontWeight: 700, letterSpacing: '0.14em' }}
                            >
                                Två simulatorer
                            </Typography>
                            <Typography id="falcon-heading" component="h2" variant="h2" sx={{ mt: 2 }}>
                                Möt Foresight Falcon.
                            </Typography>
                            <Typography color="text.secondary" sx={{ mt: 3, maxWidth: 520 }}>
                                I vår studio finns två simulatorer med Foresight Sports Falcon. Den takmonterade
                                tekniken använder fyra kameror för att fånga dina slag och mäta bland annat
                                bollhastighet, utgångsvinkel och spinn.
                            </Typography>
                            <Typography color="text.secondary" sx={{ mt: 2, maxWidth: 520 }}>
                                Upptäck vad som händer i träffen, utmana vännerna eller spela en runda inomhus. Oavsett
                                om du vill utveckla spelet eller bara ha kul är studion en plats för mer golf.
                            </Typography>
                        </Box>
                        <Box
                            sx={{
                                position: 'relative',
                                bgcolor: '#000',
                            }}
                        >
                            <Box
                                component="img"
                                src={falconStudioImage}
                                alt="Illustration av en golfsimulator med Foresight Falcon"
                                loading="lazy"
                                sx={{
                                    display: 'block',
                                    width: '100%',
                                    height: 'auto',
                                }}
                            />
                            <Box
                                component="img"
                                src={falconImage}
                                alt="Foresight Falcon, takmonterad enhet"
                                loading="lazy"
                                sx={{
                                    position: 'absolute',
                                    top: '4%',
                                    right: '1%',
                                    width: '48%',
                                    height: 'auto',
                                }}
                            />
                        </Box>
                    </Box>

                </Container>

                <Box
                    component="section"
                    aria-label="Bilder från studion"
                    sx={{
                        display: 'grid',
                        gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                        gap: 2,
                    }}
                >
                    {galleryImages.map((image) => (
                        <Box
                            key={image.src}
                            component="img"
                            src={image.src}
                            alt={image.alt}
                            loading="lazy"
                            sx={{
                                display: 'block',
                                width: '100%',
                                height: { xs: '75svh', md: '90svh' },
                                minHeight: 400,
                                maxHeight: 1000,
                                objectFit: 'cover',
                            }}
                        />
                    ))}
                </Box>

                <Container maxWidth="xl" sx={{ pb: { xs: 8, md: 12 } }}>
                    <Box
                        component="section"
                        id="studio-info"
                        aria-labelledby="info-heading"
                        sx={{ mt: { xs: 9, md: 14 } }}
                    >
                        <Typography
                            variant="overline"
                            color="secondary.main"
                            sx={{ fontWeight: 700, letterSpacing: '0.14em' }}
                        >
                            Planera ditt besök
                        </Typography>
                        <Typography id="info-heading" component="h2" variant="h2" sx={{ mt: 2 }}>
                            Bra att veta.
                        </Typography>
                        <Typography color="text.secondary" sx={{ mt: 2 }}>
                            Information om studion fylls på här.
                        </Typography>
                        <Box
                            sx={{
                                display: 'grid',
                                gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(3, 1fr)' },
                                gap: 2,
                                mt: 4,
                            }}
                        >
                            {information.map((item, index) => (
                                <InfoCard
                                    key={item.title}
                                    eyebrow={String(index + 1).padStart(2, '0')}
                                    title={item.title}
                                    text={item.text}
                                    action={
                                        item.opensBooking
                                            ? { label: 'Boka tid', onClick: () => setBookingOpen(true), opensDialog: true }
                                            : item.mailto
                                              ? {
                                                    label: 'Skicka förfrågan',
                                                    onClick: () => {
                                                        window.location.href = `mailto:${item.mailto.address}?subject=${encodeURIComponent(item.mailto.subject)}`;
                                                    },
                                                }
                                              : undefined
                                    }
                                />
                            ))}
                        </Box>
                    </Box>
                </Container>
            </Box>
            <SiteFooter />
            <BookingModal open={bookingOpen} onClose={() => setBookingOpen(false)} />
        </Box>
    );
}
