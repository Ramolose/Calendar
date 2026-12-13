import { isSameMonth, isToday } from "date-fns";
import { getMonthGrid, getWeekdayLabels } from "../../utils/calendar";
import { DayCell } from "./DayCell";
import type { WeekStart } from "../../types/calendar";

interface MonthViewProps {
    currentDate: Date;
    weekStart: WeekStart;
    onDayClick: (day: Date) => void;
}

export function MonthView({ currentDate, weekStart, onDayClick }: MonthViewProps) {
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
                    onClick={() => onDayClick(day)}
                />
            ))
            }
        </div>
    )
}