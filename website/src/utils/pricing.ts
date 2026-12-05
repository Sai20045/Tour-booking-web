// Booking price calculation (display only).
// IMPORTANT: the browser can be tampered with, so in Phase 9 the BACKEND will
// recalculate the price before taking payment. This copy only powers the UI.

// GST on tour-operator packages in India is 5% (without input tax credit).
export const GST_RATE = 0.05

export interface PriceBreakdown {
  subtotal: number
  gst: number
  total: number
}

export function calculateBookingPrice(pricePerPerson: number, travellers: number): PriceBreakdown {
  const subtotal = pricePerPerson * travellers
  const gst = Math.round(subtotal * GST_RATE) // round to whole rupees
  return { subtotal, gst, total: subtotal + gst }
}
