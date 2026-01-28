import "dotenv/config";
import {
    UserController
} from "./user.controller";
import {
    UserService
} from "./user.service";
import {
    Module
} from "@nestjs/common";
import {
    JwtModule 
} from "@nestjs/jwt";

//Providers
import {
    databaseProviders
} from "src/database/database.providers";
import {
    modelProviders 
} from "src/database/model.providers";

@Module({
    imports: [
        JwtModule.register({
            secret: process.env.JWT_SECRET_KEY,
            signOptions: {
                expiresIn: "10000s",
            }
        })
    ],
    controllers: [
        UserController
    ],
    providers: [
        UserService,
        ...databaseProviders,
        ...modelProviders
    ]
})
export class UserModule {}
