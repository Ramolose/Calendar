import { useState, type FormEvent } from "react";
import { format, isAfter } from "date-fns";
import { EVENT_COLORS, type CalendarEvent, type EventColor } from "../../types/event";

interface EventFormData {
    title: string;
    date: string;
    startTime: string;
    endTime: string;
    color: EventColor;
    description: string;
}

interface EventModalProps {
    day: Date;
    onClose: () => void;
    onSave: (event: Omit<CalendarEvent, "id">) => void;
}

export function EventModal({ day, onClose, onSave}: EventModalProps) {
    const [form, setForm] = useState<EventFormData>({
        title: "",
        date: format(day, "yyyy-MM-dd"),
        startTime: "09:00",
        endTime: "10:00",
        color: "blue",
        description: "",
    })
    const [error, setError] = useState<string | null>(null);

    function update<K extends keyof EventFormData>(key: K, value: EventFormData[K]) {
        setForm((f) => ({ ...f, [key]: value}));
    }

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const start = new Date(`${form.date}T${form.startTime}`);
        const end = new Date(`${form.date}T${form.endTime}`);

        if (!form.title.trim()) {
            setError("Le titre est obligatoire")
            return
        }
        if (!isAfter(end, start)) {
            setError("La fin doit être après le début")
            return
        }
        onSave({
            title: form.title.trim(),
            start,
            end,
            color: form.color,
            description: form.description.trim() || undefined
        })
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <form className="modal" onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
                <h3>Nouvel événement</h3>

                <input placeholder="Titre" value={form.title}
                    onChange={(e) => update("title", e.target.value)} autoFocus />
                <input type="date" value={form.date}
                    onChange={(e) => update("date", e.target.value)} />
                
                <div className="row">
                    <input type="time" value={form.startTime}
                        onChange={(e) => update("startTime", e.target.value)} />
                    <input type="time" value={form.endTime}
                        onChange={(e) => update("endTime", e.target.value)} />
                </div>

                <select value={form.color}
                    onChange={(e) => update("color", e.target.value as EventColor)}>
                    {EVENT_COLORS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>

                <textarea placeholder="Description (optionnel)" value={form.description}
                    onChange={(e) => update("description", e.target.value)} />
                
                {error && <p className="error">{error}</p>}

                <div className="row">
                    <button type="button" onClick={onClose}>Annuler</button>
                    <button type="submit">Créer</button>
                </div>
            </form>
        </div>
    )
}