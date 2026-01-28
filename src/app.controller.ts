import {
    Controller,
    Get
} from "@nestjs/common";
import {
    AppService
} from "./app.service";
import {
    ApiExcludeController
} from "@nestjs/swagger";

@ApiExcludeController(true)
@Controller()
export class AppController {
    constructor(
        private readonly appService: AppService
    ) {}

    @Get("/health")
    healthCheck(): string {
        return this.appService.healthCheck();
    }
}
