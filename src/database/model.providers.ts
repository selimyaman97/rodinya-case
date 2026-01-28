import {
    Connection
} from "mongoose";

//Schemas
import {
    MediaSchema 
} from "./schemas/media.schema";
import {
    UserSchema 
} from "./schemas/user.schema";

export const modelProviders = [
    {
        provide: "USER_MODEL",
        useFactory: (
            connection: Connection,
        ) =>
            connection.model(
                "User",
                UserSchema
            ),
        inject: ["DATABASE_CONNECTION"]
    },
    {
        provide: "MEDIA_MODEL",
        useFactory: (
            connection: Connection,
        ) =>
            connection.model(
                "Media",
                MediaSchema
            ),
        inject: ["DATABASE_CONNECTION"]
    }
];
