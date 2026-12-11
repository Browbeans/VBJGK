import { Dialog, Drawer, IconButton, Typography, useMediaQuery, useTheme, type Breakpoint } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useId, type ReactNode } from 'react';

export type ResponsiveModalProps = {
    open: boolean;
    onClose: () => void;
    title: string;
    children: ReactNode;
    /** Viewports at or above this breakpoint get a centered dialog, smaller ones a bottom drawer. */
    desktopBreakpoint?: Breakpoint;
    closeLabel?: string;
};

const Layout = styled('div')({
    display: 'flex',
    flexDirection: 'column',
    height: '100%',
});

const Header = styled('header')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: theme.spacing(1.5, 2),
    borderBottom: `1px solid ${theme.palette.divider}`,
    [theme.breakpoints.up('md')]: {
        padding: theme.spacing(1.5, 3),
    },
}));

const Body = styled('div')({
    flexGrow: 1,
    minHeight: 0,
    overflow: 'auto',
});

const CloseButton = styled(IconButton)({
    fontSize: '1.75rem',
    lineHeight: 1,
});

const StyledDialog = styled(Dialog)({
    '& .MuiDialog-paper': {
        height: '90vh',
        borderRadius: 0,
    },
});

const StyledDrawer = styled(Drawer)(({ theme }) => ({
    '& .MuiDrawer-paper': {
        height: '92svh',
        borderTopLeftRadius: theme.spacing(2),
        borderTopRightRadius: theme.spacing(2),
    },
}));

export default function ResponsiveModal({
    open,
    onClose,
    title,
    children,
    desktopBreakpoint = 'md',
    closeLabel = 'Stäng',
}: ResponsiveModalProps) {
    const theme = useTheme();
    const isDesktop = useMediaQuery(theme.breakpoints.up(desktopBreakpoint));
    const titleId = useId();

    const content = (
        <Layout>
            <Header>
                <Typography id={titleId} component="h2" variant="h6" fontWeight={700}>
                    {title}
                </Typography>
                <CloseButton onClick={onClose} aria-label={closeLabel}>
                    ×
                </CloseButton>
            </Header>
            <Body>{children}</Body>
        </Layout>
    );

    if (isDesktop) {
        return (
            <StyledDialog open={open} onClose={onClose} maxWidth="lg" fullWidth aria-labelledby={titleId}>
                {content}
            </StyledDialog>
        );
    }

    return (
        <StyledDrawer
            anchor="bottom"
            open={open}
            onClose={onClose}
            slotProps={{ paper: { role: 'dialog', 'aria-modal': true, 'aria-labelledby': titleId } }}
        >
            {content}
        </StyledDrawer>
    );
}
