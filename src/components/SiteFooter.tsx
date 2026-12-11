import FacebookIcon from '@mui/icons-material/Facebook';
import InstagramIcon from '@mui/icons-material/Instagram';
import { Container, IconButton, Link, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Link as RouterLink } from 'react-router';
import defaultImage from '../assets/Green Hål 18.jpeg';
import logo from '../assets/logo-white.png';
import { club, clubMapsUrl } from '../config/club';

type SiteFooterProps = {
    image?: string;
};

const socialLinks = [
    { label: 'Facebook', href: club.social.facebook, Icon: FacebookIcon },
    { label: 'Instagram', href: club.social.instagram, Icon: InstagramIcon },
];

const Root = styled('footer', { shouldForwardProp: (prop) => prop !== 'image' })<{ image: string }>(
    ({ theme, image }) => ({
        color: theme.palette.common.white,
        backgroundColor: theme.palette.primary.dark,
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.8)), url("${image}")`,
        backgroundSize: 'cover',
        backgroundPosition: 'center 70%',
    }),
);

const Main = styled('div')(({ theme }) => ({
    display: 'grid',
    gap: theme.spacing(5),
    padding: theme.spacing(8, 0, 6),
    [theme.breakpoints.up('sm')]: {
        gridTemplateColumns: 'repeat(2, 1fr)',
    },
    [theme.breakpoints.up('md')]: {
        gridTemplateColumns: 'auto repeat(3, 1fr)',
        gap: theme.spacing(8),
        padding: theme.spacing(10, 0, 8),
    },
}));

const LogoLink = styled(Link)({
    display: 'block',
    width: 'fit-content',
}) as typeof Link;

const Logo = styled('img')({
    display: 'block',
    width: 120,
    height: 'auto',
});

const ColumnHeading = styled(Typography)(({ theme }) => ({
    display: 'block',
    marginBottom: theme.spacing(1.5),
    fontWeight: 700,
    letterSpacing: '0.14em',
    color: theme.palette.warning.main,
}));

const Address = styled('address')({
    fontStyle: 'normal',
    lineHeight: 1.8,
});

const FooterLink = styled(Link)(({ theme }) => ({
    display: 'block',
    width: 'fit-content',
    color: 'inherit',
    lineHeight: 1.8,
    textDecorationColor: 'rgba(255, 255, 255, 0.4)',
    '&:hover': { textDecorationColor: theme.palette.common.white },
}));

const SocialList = styled('ul')(({ theme }) => ({
    display: 'flex',
    gap: theme.spacing(1),
    margin: 0,
    marginLeft: theme.spacing(-1),
    padding: 0,
    listStyle: 'none',
}));

const SocialButton = styled(IconButton)(({ theme }) => ({
    color: theme.palette.common.white,
    transition: theme.transitions.create('color'),
    '&:hover': { color: theme.palette.warning.main },
})) as typeof IconButton;

const BottomBar = styled('div')(({ theme }) => ({
    padding: theme.spacing(3, 0),
    borderTop: '1px solid rgba(255, 255, 255, 0.15)',
    color: theme.palette.grey[400],
}));

export default function SiteFooter({ image = defaultImage }: SiteFooterProps) {
    return (
        <Root image={image}>
            <Container maxWidth="xl">
                <Main>
                    <LogoLink component={RouterLink} to="/" aria-label={`${club.name} – startsida`}>
                        <Logo src={logo} alt="" />
                    </LogoLink>
                    <div>
                        <ColumnHeading variant="overline">Besöksadress</ColumnHeading>
                        <Address>
                            {club.name}
                            <br />
                            {club.address.street}
                            <br />
                            {club.address.postalCode} {club.address.city}
                        </Address>
                        <FooterLink href={clubMapsUrl} target="_blank" rel="noopener noreferrer">
                            Hitta hit →
                        </FooterLink>
                    </div>
                    <div>
                        <ColumnHeading variant="overline">Kontakt</ColumnHeading>
                        <FooterLink href={`tel:${club.phone.replace(/\D/g, '')}`}>{club.phone}</FooterLink>
                        <FooterLink href={`mailto:${club.email}`}>{club.email}</FooterLink>
                    </div>
                    <nav aria-label="Sociala medier">
                        <ColumnHeading variant="overline">Följ oss</ColumnHeading>
                        <SocialList>
                            {socialLinks.map(({ label, href, Icon }) => (
                                <li key={label}>
                                    <SocialButton
                                        component="a"
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        aria-label={`${club.name} på ${label}`}
                                    >
                                        <Icon fontSize="large" />
                                    </SocialButton>
                                </li>
                            ))}
                        </SocialList>
                    </nav>
                </Main>
                <BottomBar>
                    <Typography variant="body2">
                        © {new Date().getFullYear()} {club.name} · {club.shortName}
                    </Typography>
                </BottomBar>
            </Container>
        </Root>
    );
}
