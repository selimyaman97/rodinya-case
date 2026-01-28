import mongoose, {
    Document
} from "mongoose";

export interface Media extends Document {
    _id: mongoose.Types.ObjectId;
    ownerId: mongoose.Types.ObjectId;
    fileName: string;
    filePath: string;
    mimeType: string;
    size: number;
    allowedUserIds: mongoose.Types.ObjectId[];
    createdAt: Date;
}
