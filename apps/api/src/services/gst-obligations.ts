/** Standard dates, excluding notified extensions. Source: GSTN QRMP advisory,
 * https://tutorial.gst.gov.in/offlineutilities/returns/QRMP_Advisory.pdf
 */
const TWENTY_SECOND = new Set(["22","23","24","25","26","27","29","30","31","32","33","34","35","36","37"]);
export function threeBDueOn(period: string, qrmp: boolean, stateCode: string) {
  const next = new Date(Date.UTC(Number(period.slice(0, 4)), Number(period.slice(5, 7)), 1)).toISOString().slice(0, 7);
  return `${next}-${qrmp ? TWENTY_SECOND.has(stateCode) ? "22" : "24" : "20"}`;
}
export function latestThreeB(today: string, qrmp: boolean, stateCode: string, booksBeginOn: string) {
  const y = Number(today.slice(0, 4)), month = Number(today.slice(5, 7));
  const endMonth = qrmp ? Math.floor((month - 1) / 3) * 3 : month - 1;
  const period = new Date(Date.UTC(y, endMonth - 1, 1)).toISOString().slice(0, 7);
  if (period < booksBeginOn.slice(0, 7) || today <= threeBDueOn(period, qrmp, stateCode)) return null;
  return `${period.slice(5, 7)}${period.slice(0, 4)}`;
}
