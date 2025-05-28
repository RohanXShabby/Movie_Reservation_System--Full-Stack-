import { bookingModel } from '../Models/booking.model.js';
import customError from '../Utils/errorHandler.js';



export const addBookingController = async (request, response, next) => {
    const { userId, showId, seats, totalAmount, isConfirmed } = request.body;
    if (!userId || !showId || !seats || !totalAmount) {
        return next(new customError('All fields are required', 400));
    }
    const newBooking = await bookingModel.create({ userId, showId, seats, totalAmount, isConfirmed });
    response.status(201).json({ success: true, message: 'Booking added successfully', booking: newBooking });
};

export const getAllBookingController = async (request, response, next) => {
    const bookings = await bookingModel.find().populate('userId').populate('showId');
    response.status(200).json({ success: true, bookings });
};