import {
    Ban,
    BedDouble,
    CircleCheck,
    CircleParking,
    List,
    PawPrint,
    Users,
    Wifi,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';
import { TopBar } from '../components/ui';
import { hotelById, policiesFor, RATES } from '../data';
import { formatDayYear } from '../format';
import { useStore } from '../store';

function PolicySection({
    icon: Icon,
    title,
    children,
}: {
    icon: LucideIcon;
    title: string;
    children: ReactNode;
}) {
    return (
        <section className="flex gap-4 border-b border-st-border-soft px-4 py-3">
            <Icon
                className="mt-0.5 size-6 shrink-0"
                strokeWidth={1.5}
                aria-hidden
            />
            <div className="flex min-w-0 flex-col gap-1">
                <h2 className="st-strong1">{title}</h2>
                {children}
            </div>
        </section>
    );
}

export function PropertyPoliciesScreen({ bookingId }: { bookingId?: string }) {
    const { bookings, tripsLoading } = useStore();
    const booking = bookings.find((item) => item.id === bookingId);
    const hotel = hotelById(booking?.hotelId);
    const rate = RATES.find((item) => item.id === booking?.rateId);
    const fallback = booking ? `/stay/${booking.id}` : '/';

    if (!booking || !hotel || !rate) {
        return (
            <div className="min-h-full bg-st-surface">
                <TopBar
                    title="Property policies"
                    fallback={fallback}
                    back="chevron"
                />
                <p role="status" className="p-4 st-body2 text-st-text-alt">
                    {tripsLoading
                        ? 'Loading your trip…'
                        : "We can't find this booking."}
                </p>
            </div>
        );
    }

    const policies = policiesFor(hotel);

    return (
        <div className="min-h-full bg-st-surface">
            <TopBar
                title="Property policies"
                fallback={fallback}
                back="chevron"
            />
            <main>
                {rate.cancellable ? (
                    <PolicySection icon={CircleCheck} title="Free cancellation">
                        <p className="st-body1">
                            You can cancel for free before{' '}
                            {formatDayYear(booking.search.checkIn)}.
                        </p>
                    </PolicySection>
                ) : (
                    <PolicySection icon={Ban} title="Non-refundable">
                        <p className="st-body1">
                            If you cancel, modify the booking, or don't show up,
                            the fee will be the total price of the reservation.
                        </p>
                    </PolicySection>
                )}
                <PolicySection icon={BedDouble} title="Children and extra beds">
                    <h3 className="pt-1 st-strong2">Child policies</h3>
                    <p className="st-body1">{policies.children}</p>
                    <h3 className="pt-3 st-strong2">
                        Cot and extra bed policies
                    </h3>
                    <p className="st-body1">{policies.extraBeds}</p>
                </PolicySection>
                <PolicySection icon={Users} title="Groups">
                    <p className="st-body1">{policies.groups}</p>
                </PolicySection>
                <PolicySection icon={Wifi} title="Internet">
                    <p className="st-body1">{policies.internet}</p>
                </PolicySection>
                <PolicySection icon={CircleParking} title="Parking">
                    <p className="st-body1">{policies.parking}</p>
                </PolicySection>
                <PolicySection icon={PawPrint} title="Pets">
                    <p className="st-body1">{policies.pets}</p>
                </PolicySection>
                <PolicySection icon={List} title="Parties">
                    <p className="st-body1">{policies.parties}</p>
                </PolicySection>
            </main>
        </div>
    );
}
