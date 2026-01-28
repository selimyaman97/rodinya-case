import "dotenv/config";
import {
    CustomValidationPipe 
} from "./validations/custom.validation.pipe";
import {
    ErrorInterceptor 
} from "./interceptors/error.interceptor";
import {
    DocumentBuilder,
    SwaggerModule
} from "@nestjs/swagger";
import {
    useContainer 
} from "class-validator";
import {
    NestFactory
} from "@nestjs/core";
import {
    AppModule
} from "./app.module";

async function bootstrap() {
    const app = await NestFactory.create(
        AppModule
    );

    const options = new DocumentBuilder()
        .setTitle("Rodinya")
        .setDescription("Rodinya - Service")
        .setVersion("1.0.0")
        .addBearerAuth(
            {
                type: "http",
                scheme: "bearer",
                bearerFormat: "JWT",
                name: "Authorization",
                in: "header",
            },
            "jwt-auth"
        )
        .build();
    const document = SwaggerModule.createDocument(app, options);

    SwaggerModule.setup("api/v1", app, document);

    app.useGlobalInterceptors(new ErrorInterceptor());
    useContainer(app.select(AppModule), {
        fallbackOnErrors: true
    });

    app.useGlobalPipes(new CustomValidationPipe());

    app.enableCors({
        credentials: true,
        origin: "*",
        methods: "GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS",
        allowedHeaders: [
            "Content-Type",
            "Accept",
            "Authorization",
            "authorization",
            "Referer",
            "referer"
        ]
    });

    app.listen(process.env.PORT);
}
bootstrap();
