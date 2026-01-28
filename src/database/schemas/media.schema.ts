import * as mongoose from "mongoose";

export const MediaSchema = new mongoose.Schema({
    ownerId: mongoose.Types.ObjectId,
    fileName: String,
    filePath: String,
    mimeType: String,
    size: Number,
    allowedUserIds: {
        type: [mongoose.Types.ObjectId],
        default: []
    }
}, {
    timestamps: true
});
