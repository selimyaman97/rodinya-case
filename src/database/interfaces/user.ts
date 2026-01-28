import mongoose, {
    Document
} from "mongoose";

export interface User extends Document {
    _id: mongoose.Types.ObjectId;
    email: string;
    passwordHash: string;
    role: "user" | "admin";
    refreshToken: string;
    createdAt: Date;
    updatedAt: Date;
}
