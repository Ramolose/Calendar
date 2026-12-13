import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval } from "date-fns";
import type { WeekStart } from "../types/calendar";

export function getMonthGrid(date: Date, weekStartsOn: WeekStart = 0): Date[] {
    const start = startOfWeek(startOfMonth(date), { weekStartsOn })
    const end = endOfWeek(endOfMonth(date), { weekStartsOn })
    return eachDayOfInterval({ start, end })
}

const WEEKDAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"] as const;

export function getWeekdayLabels(weekStartsOn: WeekStart) {
  return [...WEEKDAYS.slice(weekStartsOn), ...WEEKDAYS.slice(0, weekStartsOn)];
}