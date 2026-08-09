import { useState } from 'react'
import DateBar from '../components/UI/DateBar'
import SelectTheater from '../components/UI/SelectTheater'

const TicketBookingPage = () => {
    const [selectedDate, setSelectedDate] = useState(0);
    return (
        <div className="min-h-screen bg-dark-primary">
            <DateBar activeIndex={selectedDate} onSelect={setSelectedDate} />
            <SelectTheater selectedDate={selectedDate} />
        </div>
    )
}

export default TicketBookingPage
