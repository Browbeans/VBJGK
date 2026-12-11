import EmbedFrame from './EmbedFrame';
import ResponsiveModal from './ResponsiveModal';

export const BOOKING_URL = 'https://book.sweetspot.io/clubs/vara-bjertorp-golfklubb/2696/tee-sheet';

type BookingModalProps = {
    open: boolean;
    onClose: () => void;
};

export default function BookingModal({ open, onClose }: BookingModalProps) {
    return (
        <ResponsiveModal open={open} onClose={onClose} title="Boka simulator" closeLabel="Stäng bokning">
            <EmbedFrame src={BOOKING_URL} title="Bokning av golfstudio via Sweetspot" />
        </ResponsiveModal>
    );
}
