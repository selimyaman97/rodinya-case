import "dotenv/config";
import {
    AuthController
} from "./auth.controller";
import {
    PassportModule 
} from "@nestjs/passport";
import {
    AuthService
} from "./auth.service";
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
        PassportModule,
        JwtModule.register({
            secret: process.env.JWT_ACCESS_SECRET,
            signOptions: {
                expiresIn: "10000s",
            }
        })
    ],
    controllers: [
        AuthController
    ],
    providers: [
        AuthService,
        ...databaseProviders,
        ...modelProviders
    ]
})
export class AuthModule {}
