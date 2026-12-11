import { ButtonBase, Typography, type TypographyProps } from '@mui/material';
import { styled } from '@mui/material/styles';

export type InfoCardAction = {
    label: string;
    onClick: () => void;
    /** Set when the action opens a dialog/drawer, for assistive tech. */
    opensDialog?: boolean;
};

export type InfoCardProps = {
    eyebrow?: string;
    title: string;
    text: string;
    /** When set, the whole card becomes clickable and triggers this action. */
    action?: InfoCardAction;
};

const Card = styled('section', {
    shouldForwardProp: (prop) => prop !== 'interactive',
})<{ interactive: boolean }>(({ theme, interactive }) => ({
    position: 'relative',
    minHeight: 180,
    padding: theme.spacing(3),
    backgroundColor: theme.palette.background.paper,
    border: `1px solid ${theme.palette.divider}`,
    cursor: interactive ? 'pointer' : undefined,
    transition: theme.transitions.create(['transform', 'border-color'], { duration: 200 }),
    '&:hover': {
        transform: 'translateY(-4px)',
        borderColor: theme.palette.secondary.main,
    },
    '@media (prefers-reduced-motion: reduce)': {
        transition: 'none',
        '&:hover': { transform: 'none' },
    },
}));

const Eyebrow = styled(Typography)(({ theme }) => ({
    color: theme.palette.secondary.main,
    fontWeight: 700,
}));

const Title = styled((props: TypographyProps) => <Typography component="h3" {...props} />)(({ theme }) => ({
    marginTop: theme.spacing(1),
    fontWeight: 700,
}));

const Text = styled(Typography)(({ theme }) => ({
    marginTop: theme.spacing(1.5),
    color: theme.palette.text.secondary,
}));

// The ::after overlay stretches the button's click target across the whole card
// while keeping valid markup (headings are not allowed inside a <button>).
const ActionButton = styled(ButtonBase)(({ theme }) => ({
    position: 'static',
    marginTop: theme.spacing(2),
    color: theme.palette.secondary.main,
    fontSize: '1rem',
    fontWeight: 700,
    '&::after': {
        content: '""',
        position: 'absolute',
        inset: 0,
    },
    '&.Mui-focusVisible': {
        outline: `2px solid ${theme.palette.secondary.main}`,
        outlineOffset: 2,
    },
}));

export default function InfoCard({ eyebrow, title, text, action }: InfoCardProps) {
    return (
        <Card interactive={Boolean(action)}>
            {eyebrow && <Eyebrow variant="overline">{eyebrow}</Eyebrow>}
            <Title variant="h5">{title}</Title>
            <Text>{text}</Text>
            {action && (
                <ActionButton onClick={action.onClick} aria-haspopup={action.opensDialog ? 'dialog' : undefined}>
                    {action.label} →
                </ActionButton>
            )}
        </Card>
    );
}
