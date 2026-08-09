import { useEffect, useState } from "react";

const DateBar = ({ activeIndex = 0, onSelect }) => {
    const [days, setDays] = useState([]);

    useEffect(() => {
        const today = new Date();
        const newDays = Array.from({ length: 7 }, (_, i) => {
            const futureDate = new Date();
            futureDate.setDate(today.getDate() + i);

            return {
                day: futureDate.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase(), // "MON"
                date: futureDate.getDate(), // 29
                month: futureDate.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(), // "MAY"
            };
        });

        setDays(newDays);
    }, []);

    return (
        <div className="border-b border-white/10 bg-dark-primary/95 px-4 py-4 shadow-lg backdrop-blur md:px-10">
            <div className="mx-auto flex max-w-6xl justify-start gap-3 overflow-x-auto text-dark-text">
                {days.map(({ day, date, month }, index) => (
                    <button
                        key={index}
                        onClick={() => onSelect?.(index)}
                        className={`flex min-w-16 flex-col items-center rounded-xl px-4 py-2 transition whitespace-nowrap ${activeIndex === index
                            ? 'bg-dark-accent text-white shadow-lg shadow-dark-accent/20'
                            : 'text-dark-text/75 hover:bg-dark-secondary'
                            }`}
                    >
                        <span className="text-xs font-semibold">{day}</span>
                        <span className="text-xl font-bold">{date}</span>
                        <span className="text-xs">{month}</span>
                    </button>
                ))}
            </div>
        </div>
    );
};

export default DateBar;
