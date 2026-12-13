import { useState } from "react";
import { addMonths, subMonths } from "date-fns";
import { Header } from "./components/Calendar/Header";
import { MonthView } from "./components/Calendar/MonthView";
import "./App.css";

export default function App() {
    const [currentDate, setCurrentDate] = useState(new Date())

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
                onDayClick={(day) => console.log(day)}
            />
        </div>
    )
}