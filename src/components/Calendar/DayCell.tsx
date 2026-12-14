import type { CalendarEvent } from "../../types/event";

interface DayCellProps {
  day: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  events: CalendarEvent[];
  onClick: (day: Date) => void;
  onDeleteEvent: (id: string) => void;
}

export function DayCell({ day, isCurrentMonth, isToday, events, onClick, onDeleteEvent }: DayCellProps) {
  const classes = ["day", !isCurrentMonth && "muted", isToday && "today"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} onClick={() => onClick(day)}>
      <span>{day.getDate()}</span>
      {events.map((ev) => (
        <div
          key={ev.id}
          className={`event ${ev.color}`}
          title="Cliquer pour supprimer"
          onClick={(e) => {
            e.stopPropagation()
            if (confirm(`Supprimer "${ev.title}"?`)) onDeleteEvent(ev.id)
          }}
        >
          {ev.title} 
        </div>
      ))}
    </div>
  );
}