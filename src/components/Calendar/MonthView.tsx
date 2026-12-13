import { isSameMonth, isToday } from "date-fns";
import { getMonthGrid } from "../../utils/calendar";
import { DayCell } from "./DayCell";

const WEEKDAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"] as const;

interface MonthViewProps {
    currentDate: Date;
    onDayClick: (day: Date) => void;
}

export function MonthView({ currentDate, onDayClick }: MonthViewProps) {
    const days = getMonthGrid(currentDate);

    return (
        <div className="month-grid">
            {WEEKDAYS.map((d) => <div key={d} className="weekday">{d}</div>)}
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