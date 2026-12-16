import { bookingStatuses, paymentStatuses, type Booking, type BookingStatus, type PaymentStatus } from '../../types'
import { cn } from '../../utils/cn'
import { formatDate, formatINR } from '../../utils/format'
import StatusBadge, { StatusSelect } from '../ui/StatusBadge'

// Table of bookings.
// - `compact` hides the less important columns (dashboard "Recent bookings").
// - `onUpdate` turns the Payment and Status columns into dropdowns, so an
//   admin can confirm, cancel or mark a booking paid right from the table.

type BookingChange = { status?: BookingStatus; paymentStatus?: PaymentStatus }

interface BookingsTableProps {
  bookings: Booking[]
  compact?: boolean
  onUpdate?: (booking: Booking, change: BookingChange) => void
  updatingId?: string | null // row currently being saved
}

const secondary = 'text-[11px] font-medium whitespace-nowrap text-muted'

export default function BookingsTable({ bookings, compact = false, onUpdate, updatingId }: BookingsTableProps) {
  return (
    <div className="overflow-x-auto">
      {/* Compact mode uses tighter cell padding so it fits in a narrower card. */}
      <table className={cn('data-table', compact && '[&_td]:px-3.5 [&_th]:px-3.5')}>
        <thead>
          <tr>
            <th scope="col">Booking</th>
            <th scope="col">Customer</th>
            <th scope="col">Tour</th>
            <th scope="col" className="text-right">Amount</th>
            {!compact && <th scope="col">Payment</th>}
            <th scope="col">Status</th>
          </tr>
        </thead>
        <tbody>
          {bookings.map((booking) => {
            const isSaving = updatingId === booking.id
            return (
              <tr key={booking.id} className={cn(isSaving && 'opacity-60')}>
                <td>
                  <p className="font-bold whitespace-nowrap text-ink">{booking.reference}</p>
                  <p className={secondary}>Booked {formatDate(booking.bookedOn)}</p>
                </td>
                <td>
                  <p className="font-bold whitespace-nowrap text-ink">{booking.customerName}</p>
                  {!compact && (
                    <>
                      <p className={secondary}>{booking.customerPhone}</p>
                      <p className={secondary}>{booking.customerEmail}</p>
                    </>
                  )}
                </td>
                <td className={compact ? 'max-w-52' : 'max-w-64'}>
                  <p className="truncate font-semibold text-ink" title={booking.tourTitle}>{booking.tourTitle}</p>
                  <p className={secondary}>
                    Travels {formatDate(booking.travelDate)}
                    {!compact && ` · ${booking.travellers} ${booking.travellers === 1 ? 'guest' : 'guests'}`}
                  </p>
                  {!compact && booking.notes && (
                    <p className="truncate text-[11px] font-medium text-amber-700" title={booking.notes}>Note: {booking.notes}</p>
                  )}
                </td>
                <td className="text-right font-bold whitespace-nowrap">{formatINR(booking.amount)}</td>
                {!compact && (
                  <td>
                    {onUpdate ? (
                      <StatusSelect
                        label={`Payment for ${booking.reference}`}
                        value={booking.paymentStatus}
                        options={paymentStatuses}
                        disabled={isSaving}
                        onChange={(paymentStatus) => onUpdate(booking, { paymentStatus })}
                      />
                    ) : (
                      <StatusBadge status={booking.paymentStatus} />
                    )}
                  </td>
                )}
                <td>
                  {onUpdate && !compact ? (
                    <StatusSelect
                      label={`Status for ${booking.reference}`}
                      value={booking.status}
                      options={bookingStatuses}
                      disabled={isSaving}
                      onChange={(status) => onUpdate(booking, { status })}
                    />
                  ) : (
                    <StatusBadge status={booking.status} />
                  )}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
