import type { Course } from "@/types";

const priceFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
});

/** 120 becomes "$120". */
export function formatPrice(price: number) {
  return priceFormatter.format(price);
}

const dateFormatter = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  // "2027-01-11" is read as midnight UTC. Another time zone could show the day before.
  timeZone: "UTC",
});

/** "2027-01-11" becomes "11 January 2027". */
export function formatDate(date: string) {
  return dateFormatter.format(new Date(date));
}

/** "4 of 20 seats left", or "Full" when no seats remain. */
export function formatSeatsLeft({
  totalSeats,
  seatsTaken,
}: Pick<Course, "totalSeats" | "seatsTaken">) {
  const seatsLeft = totalSeats - seatsTaken;
  return seatsLeft > 0 ? `${seatsLeft} of ${totalSeats} seats left` : "Full";
}

/** "Mei Lin Tan" becomes "ML". */
export function getInitials(name: string) {
  return name
    .split(" ")
    .map((word) => word[0])
    .join("")
    .slice(0, 2);
}
