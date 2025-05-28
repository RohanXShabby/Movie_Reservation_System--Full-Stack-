import { showModel } from '../Models/shows.model.js';
import customError from '../Utils/errorHandler.js';

export const addShowController = async (request, response, next) => {
    const { movieId, screenId, theaterId, date, time, format, seatPrice } = request.body;
    if (!movieId || !screenId || !theaterId || !date || !time || !seatPrice) {
        return next(new customError('All fields are required', 400));
    }
    const newShow = await showModel.create({ movieId, screenId, theaterId, date, time, format, seatPrice });
    response.status(201).json({ success: true, message: 'Show added successfully', show: newShow });
};


export const getAllShowController = async (request, response, next) => {
    const shows = await showModel.find().populate('movieId').populate('screenId').populate('theaterId');
    response.status(200).json({ success: true, shows });
};