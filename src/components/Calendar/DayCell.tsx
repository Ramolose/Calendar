interface DayCellProps {
  day: Date;
  isCurrentMonth: boolean;
  isToday: boolean;
  onClick: (day: Date) => void;
}

export function DayCell({ day, isCurrentMonth, isToday, onClick }: DayCellProps) {
  const classes = ["day", !isCurrentMonth && "muted", isToday && "today"]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classes} onClick={() => onClick(day)}>
      {day.getDate()}
    </div>
  );
}