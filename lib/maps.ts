import { EVENT } from "@/lib/event";

export const venueDirectionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(EVENT.venue + ", Philippines")}`;
