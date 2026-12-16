// Booking price calculation. The server always recalculates the price from the
// tour in the database; the amount shown in the browser is never trusted.

// GST on tour-operator packages in India is 5% (without input tax credit).
export const GST_RATE = 0.05

export interface PriceBreakdown {
  subtotal: number
  gst: number
  total: number
}

export function calculateBookingPrice(pricePerPerson: number, travellers: number): PriceBreakdown {
  const subtotal = pricePerPerson * travellers
  const gst = Math.round(subtotal * GST_RATE) // whole rupees
  return { subtotal, gst, total: subtotal + gst }
}
