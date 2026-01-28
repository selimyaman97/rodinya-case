import * as mongoose from "mongoose";

export const UserSchema = new mongoose.Schema({
    email: String,
    passwordHash: String,
    role: {
        type: String,
        default: "user"
    },
    refreshToken: String
}, {
    timestamps: true
});
