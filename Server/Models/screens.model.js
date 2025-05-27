import mongoose from "mongoose";


const screensSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        unique: true,
    },
    showId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "shows",
        required: true,
    },
    totalSeats: {
        type: String,
        required: true
    },
    layout: {
        type: [[{
            seatNumber: String,
            seatType: String,
            available: { type: Boolean, default: true }
        }]],
        required: true
    }
}, { timestamps: true });

export const screensModel = mongoose.model('screens', screensSchema);