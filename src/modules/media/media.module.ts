import "dotenv/config";
import {
    MulterModule 
} from "@nestjs/platform-express";
import {
    MediaController
} from "./media.controller";
import {
    MediaService
} from "./media.service";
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

//Custom Validators
import {
    CustomObjectIdValidation 
} from "src/customValidators/custom.object.id.validator";
import {
    CustomMediaValidation 
} from "src/customValidators/custom.media.validator";
import {
    CustomUserValidation 
} from "src/customValidators/custom.user.validator";

@Module({
    imports: [
        JwtModule.register({
            secret: process.env.JWT_ACCESS_SECRET,
            signOptions: {
                expiresIn: "10000s",
            }
        }),
        MulterModule.register({
            dest: process.env.UPLOAD_DIR
        })
    ],
    controllers: [
        MediaController
    ],
    providers: [
        MediaService,
        ...databaseProviders,
        ...modelProviders,
        CustomObjectIdValidation,
        CustomMediaValidation,
        CustomUserValidation
    ]
})
export class MediaModule {}
