import { Router } from 'express'
import { asyncHandler } from '../Utils/asyncHandler.js'
import { bookMovieController, getAllBookingController } from '../Controllers/booking.controller.js'

export const bookingRoutes = Router()



bookingRoutes.post('/book-movie', asyncHandler(bookMovieController))

bookingRoutes.post('/getBooking/:userId', asyncHandler(getAllBookingController))