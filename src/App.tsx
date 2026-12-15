import { useState } from "react";
import { addMonths, subMonths } from "date-fns";
import { Header } from "./components/Calendar/Header";
import { MonthView } from "./components/Calendar/MonthView";
import "./App.css";
import type { WeekStart } from "./types/calendar";
import { EventModal } from "./components/EventModal/EventModal";
import type { CalendarEvent } from "./types/event";
import { useLocalStorage } from "./hooks/useLocalStorage";
import { deserializeEvents } from "./utils/eventStorage";

export default function App() {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [weekStart, setWeekStart] = useState<WeekStart>(0);
    const [events, setEvents] = useLocalStorage<CalendarEvent[]>("calendar-events", [], {
        deserialize: deserializeEvents,
    })
    const [selectedDay, setSelectedDay] = useState<Date | null>(null)

    function addEvent(data: Omit<CalendarEvent, "id">) {
        setEvents((prev) => [...prev, { ... data, id: crypto.randomUUID()}])
        setSelectedDay(null)
    }

    function deleteEvent(id: string) {
        setEvents((prev) => prev.filter((ev) => ev.id !== id))
    }

    return (
        <div className="app">
            <button onClick={() => setWeekStart((w) => (w === 0 ? 1 : 0))}>
                Semaine commence le {weekStart === 0 ? "dimanche" : "lundi"}
            </button>
            <br />
            <Header
                currentDate={currentDate}
                onPrev={() => setCurrentDate((d) => subMonths(d, 1))}
                onNext={() => setCurrentDate((d) => addMonths(d, 1))}
                onToday={() => setCurrentDate(new Date())}
            />
            <MonthView
                currentDate={currentDate} 
                weekStart={weekStart}
                events={events}
                onDayClick={setSelectedDay}
                onDeleteEvent={deleteEvent}
            />
            {selectedDay && (
                <EventModal
                    day={selectedDay}
                    onClose={() => setSelectedDay(null)}
                    onSave={addEvent}
                />
            )}
        </div>
    )
}