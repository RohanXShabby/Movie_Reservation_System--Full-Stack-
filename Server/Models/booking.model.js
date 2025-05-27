import mongoose from "mongoose";


const bookingSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "users",
        required: true,
        unique: true,
    },
    showId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "theaters",
        required: true,
    },
    seats: {
        type: [String],
        required: true
    },
    totalAmount: {
        type: String,
        required: true
    },
    isConfirmed: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

export const bookingModel = mongoose.model('bookings', bookingSchema);