import { Box } from '@mui/material';
import logoWhite from '../assets/logo-white.png';

export default function HeroWatermark() {
    return (
        <Box
            component="img"
            src={logoWhite}
            alt=""
            aria-hidden="true"
            sx={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                width: { xs: '140%', md: 'auto' },
                maxWidth: { xs: 1250, md: '75%' },
                height: 'auto',
                maxHeight: { md: '85%' },
                opacity: 0.06,
                transform: 'translate(-50%, -50%)',
                pointerEvents: 'none',
            }}
        />
    );
}
