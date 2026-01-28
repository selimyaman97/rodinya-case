import {
    UserService
} from "./user.service";
import {
    ApiBearerAuth,
    ApiOkResponse,
    ApiTags
} from "@nestjs/swagger";
import {
    Controller,
    UseGuards,
    Get,
    Req
} from "@nestjs/common";

//Guards
import {
    AuthGuard
} from "src/guards/auth.guard";

//Request DTO's

//Response DTO's
import {
    SuccessMeResponseDTO 
} from "./dto/response/success.me.response.dto";

@Controller("users")
export class UserController {
    constructor(
        private userService: UserService
    ) { }

    @ApiBearerAuth("jwt-auth")
    @ApiTags("Users")
    @ApiOkResponse({
        type: SuccessMeResponseDTO
    })
    @UseGuards(AuthGuard)
    @Get("me")
    async me(@Req() req: any) {
        return this.userService.me(req.context);
    }
}
