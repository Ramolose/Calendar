import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface HeaderProps {
    currentDate: Date;
    onPrev: () => void;
    onNext: () => void;
    onToday: () => void;
}

export function Header({ currentDate, onPrev, onNext, onToday }: HeaderProps) {
    return (
        <header className="cal-header">
            <button onClick={onPrev}>◀</button>
            <h2>{format(currentDate, 'MMMM yyyy', { locale: fr })}</h2>
            <button onClick={onNext}>▶</button>
            <button onClick={onToday}>Aujourd'hui</button>
        </header>
    )
}