export type EventColor = "blue" | "green" | "red" | "yellow"

export interface CalendarEvent {
    id: string;
    title: string;
    start: Date;
    end: Date;
    color: EventColor;
    description?: string;
}

export type CalendarView = "month" | "week" | "day"