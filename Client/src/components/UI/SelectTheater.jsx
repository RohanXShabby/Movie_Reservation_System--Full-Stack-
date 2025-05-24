import React, { useState } from "react";
import { Link, useParams } from "react-router-dom";

const theaters = [
    {
        id: 1,
        name: "Silvercity, Parsvnath Eleganza Mall, Dehradun",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSEQAUgD6ENfTgYG46D9SGmWJFhDU4si2Hz3A&s",
        distance: "2.9 km away",
        address: "Parsvnath Eleganza Mall, Dehradun",
        allowsCancellation: true,
        showtimes: [
            { time: "12:30 PM" },
            { time: "02:45 PM" },
            { time: "07:15 PM" },
            { time: "10:00 PM" },
        ],
    },
    {
        id: 2,
        name: "PVR Pacific Mall, Main Rajpur Road, Dehradun",
        logo: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTwUussN5bFcnxGNsXKlZSRwVzQTGZ0dWYgYA&s",
        distance: "5.8 km away",
        address: "Main Rajpur Road, Dehradun",
        allowsCancellation: true,
        showtimes: [
            { time: "09:50 AM" },
            { time: "12:30 PM" },
            { time: "10:30 PM" },
        ],
    },
];

const SelectTheater = () => {
    const [selected, setSelected] = useState({ theaterId: null, showIdx: null });
    const { id } = useParams()
    return (
        <div className="px-40 py-20">
            {theaters.map((theater) => (
                <div key={theater.id} className="mb-8">
                    <div className="flex items-center gap-4 mb-2">
                        <img
                            src={theater.logo}
                            alt={theater.name}
                            className="w-14 h-14 object-contain rounded-full border bg-white"
                        />
                        <div>
                            <h3 className="font-bold text-lg leading-tight">
                                {theater.name}
                            </h3>
                            <div className="text-gray-400 text-sm flex gap-2 items-center">
                                <span>{theater.distance}</span>
                                <span className="mx-1">|</span>
                                {theater.allowsCancellation && (
                                    <span>Allows cancellation</span>
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-4 mt-2">
                        {theater.showtimes.map((show, idx) => (
                            <Link to={`/movies/book-tickets/${id}/${theater.id}/${encodeURIComponent(show.time)}`}
                                key={idx}
                                type="button"
                                onClick={() => setSelected({ theaterId: theater.id, showIdx: idx })}
                                className={`cursor-pointer px-6 py-3 rounded-xl border border-gray-300 font-semibold text-lg flex flex-col items-center min-w-[120px] shadow-sm transition
                                    ${selected.theaterId === theater.id && selected.showIdx === idx
                                        ? 'bg-dark-accent text-white'
                                        : 'bg-white text-black hover:bg-dark-accent hover:text-white'}`}
                            >
                                <span>{show.time}</span>
                                {show.type && (
                                    <span className="text-xs font-normal text-gray-500 mt-1">
                                        {show.type}
                                    </span>
                                )}
                            </Link>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

export default SelectTheater;