import { ButtonBase, Collapse, Typography, useMediaQuery, type TypographyProps } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

export type InfoCardAction = {
    label: string;
    onClick: () => void;
    /** Set when the action opens a dialog/drawer, for assistive tech. */
    opensDialog?: boolean;
};

export type InfoCardProps = {
    eyebrow?: string;
    title: string;
    text: ReactNode;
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

const Text = styled('div')(({ theme }) => ({
    ...theme.typography.body1,
    color: theme.palette.text.secondary,
}));

const ExpandButton = styled(ButtonBase)(({ theme }) => ({
    position: 'relative',
    zIndex: 1,
    display: 'flex',
    marginTop: theme.spacing(1),
    color: theme.palette.secondary.main,
    fontSize: '0.875rem',
    fontWeight: 700,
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
    const textId = useId();
    const textRef = useRef<HTMLDivElement>(null);
    const [expanded, setExpanded] = useState(false);
    const [expandable, setExpandable] = useState(false);
    const [clamped, setClamped] = useState(true);
    const [collapsedHeight, setCollapsedHeight] = useState(0);
    const reduceMotion = useMediaQuery('(prefers-reduced-motion: reduce)');

    useEffect(() => {
        if (!clamped) {
            return;
        }

        const element = textRef.current;
        if (!element) {
            return;
        }

        const updateExpandable = () => {
            setCollapsedHeight(element.clientHeight);
            setExpandable(element.scrollHeight > element.clientHeight + 1);
        };
        updateExpandable();

        const observer = new ResizeObserver(updateExpandable);
        observer.observe(element);
        return () => observer.disconnect();
    }, [clamped, text]);

    return (
        <Card interactive={Boolean(action)}>
            {eyebrow && <Eyebrow variant="overline">{eyebrow}</Eyebrow>}
            <Title variant="h5">{title}</Title>
            <Collapse
                id={textId}
                in={expanded}
                collapsedSize={collapsedHeight}
                timeout={reduceMotion ? 0 : 'auto'}
                onExited={() => setClamped(true)}
                sx={{ mt: 1.5 }}
            >
                <Text
                    ref={textRef}
                    sx={
                        clamped
                            ? {
                                  display: '-webkit-box',
                                  WebkitBoxOrient: 'vertical',
                                  WebkitLineClamp: 4,
                                  overflow: 'hidden',
                              }
                            : undefined
                    }
                >
                    {text}
                </Text>
            </Collapse>
            {expandable && (
                <ExpandButton
                    onClick={() => {
                        if (!expanded) {
                            setClamped(false);
                        }
                        setExpanded(!expanded);
                    }}
                    aria-expanded={expanded}
                    aria-controls={textId}
                >
                    {expanded ? 'Visa mindre' : 'Visa mer'}
                </ExpandButton>
            )}
            {action && (
                <ActionButton onClick={action.onClick} aria-haspopup={action.opensDialog ? 'dialog' : undefined}>
                    {action.label} →
                </ActionButton>
            )}
        </Card>
    );
}
