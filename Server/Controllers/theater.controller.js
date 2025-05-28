import { theaterModel } from '../Models/theater.model.js';
import customError from '../Utils/errorHandler.js';

export const addTheaterController = async (request, response, next) => {
    const { name, city, address, screens } = request.body;
    if (!name || !city || !address || !screens) {
        return next(new customError('All fields are required', 400));
    }
    const newTheater = await theaterModel.create({ name, city, address, screens });
    response.status(201).json({ success: true, message: 'Theater added successfully', theater: newTheater });
};


export const getAllTheaterController = async (request, response, next) => {
    const theaters = await theaterModel.find().populate('name').populate('screens');
    response.status(200).json({ success: true, theaters });
};