const TicketBookingPage = () => {
    const days = [
        { day: 'SAT', date: 24, active: true },
        { day: 'SUN', date: 25, active: false },
        { day: 'MON', date: 26, active: false },
        { day: 'TUE', date: 27, active: false },
        { day: 'WED', date: 28, active: false },
        { day: 'THU', date: 29, active: false },
        { day: 'FRI', date: 30, active: false },
    ];
    const handleactive = () => {

    }
    return (
        <div className="flex justify-start gap-4 bg-dark-primary px-40 rounded-lg shadow-md text-dark-text">
            {days.map(({ day, date, active }, index) => (
                <div
                    onClick={handleactive}
                    key={index}
                    className={`flex flex-col items-center px-3 py-2 rounded-lg cursor-pointer ${active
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

export default TicketBookingPage;

