import { useState } from "react";

const DateBar = () => {
    const [days, setDays] = useState([
        { day: 'SAT', date: 24 },
        { day: 'SUN', date: 25 },
        { day: 'MON', date: 26 },
        { day: 'TUE', date: 27 },
        { day: 'WED', date: 28 },
        { day: 'THU', date: 29 },
        { day: 'FRI', date: 30 },
    ]);
    const [activeIndex, setActiveIndex] = useState(0);

    const handleactive = (e, index) => {
        setActiveIndex(index);
    };

    return (
        <div className="flex justify-start gap-4 bg-dark-primary px-40 rounded-lg shadow-md text-dark-text">
            {days.map(({ day, date }, index) => (
                <div
                    onClick={e => handleactive(e, index)}
                    key={index}
                    className={`flex flex-col items-center px-3 py-2 rounded-lg cursor-pointer ${activeIndex === index
                        ? 'bg-dark-accent text-white'
                        : 'text-dark-text hover:bg-dark-secondary transition'
                        }`}
                >
                    <span className="text-xs font-semibold">{day}</span>
                    <span className="text-xl font-bold">{date}</span>
                    <span className="text-xs">MAY</span>
                </div>
            ))}
        </div>
    );
};

export default DateBar;

