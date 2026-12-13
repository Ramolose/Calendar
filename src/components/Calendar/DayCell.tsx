import type { CalendarEvent } from "../../types/event";

interface DayCellProps {
  day: Date;
  isCurrentMonth: boolean;
  events: CalendarEvent[];
  onClick: (day: Date) => void;
}

export function DayCell({ day, isCurrentMonth, events, onClick }: DayCellProps) {
  return (
    <div className={isCurrentMonth ? "day" : "day muted"} onClick={() => onClick(day)}>
      <span>{day.getDate()}</span>
      {events.map((e) => <div key={e.id} className={`event ${e.color}`}>{e.title}</div>)}
    </div>
  );
}