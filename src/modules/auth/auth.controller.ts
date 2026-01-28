import {
    AuthService
} from "./auth.service";
import {
    ApiOkResponse,
    ApiTags
} from "@nestjs/swagger";
import {
    Controller,
    Body,
    Post
} from "@nestjs/common";

//Request DTO's
import {
    RegisterDTO 
} from "./dto/request/register.dto";
import {
    RefreshDTO 
} from "./dto/request/refresh.dto";
import {
    LoginDTO 
} from "./dto/request/login.dto";

//Response DTO's
import {
    SuccessRefreshResponseDTO 
} from "./dto/response/success.refresh.response.dto";
import {
    SuccessLoginResponseDTO 
} from "./dto/response/success.login.response.dto";
import {
    SuccessResponseDTO 
} from "./dto/response/success.response.dto";

@Controller("auth")
export class AuthController {
    constructor(
        private authService: AuthService
    ) { }

    @ApiTags("Auth")
    @ApiOkResponse({
        type: SuccessResponseDTO
    })
    @Post("register")
    async register(@Body() body: RegisterDTO) {
        return this.authService.register(body);
    }

    @ApiTags("Auth")
    @ApiOkResponse({
        type: SuccessLoginResponseDTO
    })
    @Post("login")
    async login(@Body() body: LoginDTO) {
        return this.authService.login(body);
    }

    @ApiTags("Auth")
    @ApiOkResponse({
        type: SuccessRefreshResponseDTO
    })
    @Post("refresh")
    async refresh(@Body() body: RefreshDTO) {
        return this.authService.refresh(body);
    }
}
