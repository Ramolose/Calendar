export const EVENT_COLORS = ["blue", "green", "red", "yellow"] as const;
export type EventColor = (typeof EVENT_COLORS)[number];

export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    end: Date;
    color: EventColor;
    description?: string;
}

export type CalendarView = "month" | "week" | "day"