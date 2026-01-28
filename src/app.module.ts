import "dotenv/config";
import {
    AppController
} from "./app.controller";
import {
    Module
} from "@nestjs/common";
import {
    AppService
} from "./app.service";

//Modules
import {
    MediaModule 
} from "./modules/media/media.module";
import {
    AuthModule
} from "./modules/auth/auth.module";
import {
    UserModule 
} from "./modules/user/user.module";

@Module({
    imports: [
        MediaModule,
        AuthModule,
        UserModule
    ],
    controllers: [
        AppController
    ],
    providers: [
        AppService,
    ]
})
export class AppModule { }
