import { useState } from "react";
import { addMonths, subMonths } from "date-fns";
import { Header } from "./components/Calendar/Header";
import { MonthView } from "./components/Calendar/MonthView";
import "./App.css";
import type { WeekStart } from "./types/calendar";

export default function App() {
    const [currentDate, setCurrentDate] = useState(new Date())
    const [weekStart, setWeekStart] = useState<WeekStart>(0);

    return (
        <div className="app">
            <Header
                currentDate={currentDate}
                onPrev={() => setCurrentDate((d) => subMonths(d, 1))}
                onNext={() => setCurrentDate((d) => addMonths(d, 1))}
                onToday={() => setCurrentDate(new Date())}
            />
            <MonthView
                currentDate={currentDate} 
                weekStart={weekStart}
                onDayClick={(day) => console.log(day)}
            />
            <br />
            <button onClick={() => setWeekStart((w) => (w === 0 ? 1 : 0))}>
                Semaine commence le {weekStart === 0 ? "dimanche" : "lundi"}
            </button>
        </div>
    )
}