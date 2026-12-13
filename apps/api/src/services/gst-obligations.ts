/** Standard dates, excluding notified extensions. Source: GSTN QRMP advisory,
 * https://tutorial.gst.gov.in/offlineutilities/returns/QRMP_Advisory.pdf
 */
import { qrmpThreeBDay } from "@varchasv/domain";
/** period is YYYY-MM; under QRMP it is the quarter's last month. The state groups live in the domain (Notification 76/2020-CT). */
export function threeBDueOn(period: string, qrmp: boolean, stateCode: string) {
  const next = new Date(Date.UTC(Number(period.slice(0, 4)), Number(period.slice(5, 7)), 1)).toISOString().slice(0, 7);
  return `${next}-${qrmp ? qrmpThreeBDay(stateCode) : "20"}`;
}
export function latestThreeB(today: string, qrmp: boolean, stateCode: string, booksBeginOn: string) {
  const y = Number(today.slice(0, 4)), month = Number(today.slice(5, 7));
  const endMonth = qrmp ? Math.floor((month - 1) / 3) * 3 : month - 1;
  const period = new Date(Date.UTC(y, endMonth - 1, 1)).toISOString().slice(0, 7);
  if (period < booksBeginOn.slice(0, 7) || today <= threeBDueOn(period, qrmp, stateCode)) return null;
  return `${period.slice(5, 7)}${period.slice(0, 4)}`;
}
