export function split(bill, first, second, people) {
  if (!/^\d+(?:\.\d{1,2})?$/.test(bill) || !Number.isInteger(people) ||
      people < 1 || people > 100 || Number(bill) > 1000000000) return null;
  const cents = Math.round(Number(bill) * 100);
  if (!cents) return null;
  const rate = (first + second) / 2;
  const tip = Math.round(cents * rate / 100);
  const total = cents + tip;
  return { total, tip, rate, each: Math.floor(total / people), extra: total % people };
}
