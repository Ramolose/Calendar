import { isSameDay, isSameMonth, isToday } from "date-fns";
import { getMonthGrid, getWeekdayLabels } from "../../utils/calendar";
import { DayCell } from "./DayCell";
import type { WeekStart } from "../../types/calendar";
import type { CalendarEvent } from "../../types/event";

interface MonthViewProps {
    currentDate: Date;
    weekStart: WeekStart;
    events: CalendarEvent[];
    onDayClick: (day: Date) => void;
    onDeleteEvent: (id: string) => void;
}

export function MonthView({ currentDate, weekStart, events, onDayClick, onDeleteEvent }: MonthViewProps) {
    const weekdays =  getWeekdayLabels(weekStart)
    const days = getMonthGrid(currentDate, weekStart);

    return (
        <div className="month-grid">
            {weekdays.map((d) => <div key={d} className="weekday">{d}</div>)}
            {days.map((day) => (
                <DayCell
                    key={day.toISOString()}
                    day={day}
                    isCurrentMonth={isSameMonth(day, currentDate)}
                    isToday={isToday(day)}
                    onClick={onDayClick}
                    onDeleteEvent={onDeleteEvent}
                    events={events
                        .filter((ev) => isSameDay(ev.start, day))
                        .sort((a, b) => a.start.getTime() - b.start.getTime())}
                />
            ))
            }
        </div>
    )
}