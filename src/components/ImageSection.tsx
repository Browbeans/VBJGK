import { useId } from 'react';
import { Box, Container, Typography } from '@mui/material';

type ImageSectionProps = {
    image: string;
    eyebrow: string;
    title: string;
    description: string;
};

export default function ImageSection({ image, eyebrow, title, description }: ImageSectionProps) {
    const headingId = useId();

    return (
        <Box
            component="section"
            aria-labelledby={headingId}
            sx={{
                backgroundColor: 'primary.dark',
                backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.65), rgba(0, 0, 0, 0.65)), url("${image}")`,
                backgroundSize: 'cover',
                backgroundPosition: 'center 70%',
                color: '#ffffff',
                minHeight: { xs: 320, md: 420 },
                display: 'flex',
                alignItems: 'center',
                py: { xs: 6, md: 9 },
            }}
        >
            <Container maxWidth="xl">
                <Box sx={{ maxWidth: 620 }}>
                    <Typography variant="overline" sx={{ fontWeight: 700, letterSpacing: '0.14em' }}>
                        {eyebrow}
                    </Typography>
                    <Typography id={headingId} component="h2" variant="h2" sx={{ mt: 2 }}>
                        {title}
                    </Typography>
                    <Typography sx={{ mt: 2 }}>{description}</Typography>
                </Box>
            </Container>
        </Box>
    );
}
