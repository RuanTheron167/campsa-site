export function rentalNights(startISO: string, endISO: string): number {
  if (!startISO || !endISO) return 0;
  const start = new Date(startISO + "T12:00:00");
  const end = new Date(endISO + "T12:00:00");
  const ms = end.getTime() - start.getTime();
  const nights = Math.ceil(ms / (1000 * 60 * 60 * 24));
  return Math.max(0, nights);
}

export function gearRentalTotal(
  dailyRates: number[],
  nights: number,
  depositPerItem = 500,
): { subtotal: number; deposit: number; totalDueNow: number } {
  const subtotal = dailyRates.reduce((a, b) => a + b, 0) * nights;
  const deposit = dailyRates.length * depositPerItem;
  return { subtotal, deposit, totalDueNow: subtotal + deposit };
}

export function trailerRentalTotal(
  dailyRate: number,
  weeklyRate: number,
  nights: number,
): { subtotal: number; savings: number } {
  if (nights <= 0) return { subtotal: 0, savings: 0 };
  const byDay = dailyRate * nights;
  const fullWeeks = Math.floor(nights / 7);
  const remainder = nights % 7;
  const optimized = fullWeeks * weeklyRate + remainder * dailyRate;
  const subtotal = Math.min(byDay, optimized);
  const savings = Math.max(0, byDay - subtotal);
  return { subtotal, savings };
}
