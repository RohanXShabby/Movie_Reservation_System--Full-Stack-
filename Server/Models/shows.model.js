import mongoose from "mongoose";


const showSchema = new mongoose.Schema({
    movieId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "movies",
        unique: true,
    },
    screenId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "theaters",
        required: true,
    },
    theaterId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "theaters",
        required: true,
    },
    date: {
        type: [String],
        required: true
    },
    time: {
        type: [String],
        required: true
    },
    format: {
        type: [String],
    },
    seatPrice: {
        type: [{
            seatType: { type: String, required: true },
            price: { type: Number, required: true }
        }],
        required: true
    },
}, { timestamps: true });

export const showModel = mongoose.model('shows', showSchema);