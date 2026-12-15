import type { CalendarEvent } from "../types/event";

// Tout de CalendarEvent sauf start et end + start et end en string
type StoredEvent = Omit<CalendarEvent, "start" | "end"> & { start: string, end: string};

export function deserializeEvents(raw: string): CalendarEvent[] {
    const data = JSON.parse(raw) as StoredEvent[];
    return data.map((ev) => ({
        ...ev,
        start: new Date(ev.start),
        end: new Date(ev.end)
    }));
}