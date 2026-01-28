import "dotenv/config";
import {
    Injectable,
    Inject
} from "@nestjs/common";
import {
    JwtService
} from "@nestjs/jwt";
import {
    Model
} from "mongoose";

// Actions
import {
    register,
    refresh,
    login
} from "./actions";

// Interfaces
import {
    User 
} from "src/database/interfaces/user";

// DTO's
import {
    RegisterDTO 
} from "./dto/request/register.dto";
import {
    RefreshDTO 
} from "./dto/request/refresh.dto";
import {
    LoginDTO 
} from "./dto/request/login.dto";

@Injectable()
export class AuthService {
    constructor(
        @Inject("USER_MODEL")
        private userModel: Model<User>,

        private jwtService: JwtService
    ) { }

    async register(args: RegisterDTO) {
        return await register(args, {
            userModel: this.userModel
        });
    }

    async login(args: LoginDTO) {
        return await login(args, {
            jwtService: this.jwtService,
            userModel: this.userModel
        });
    }

    async refresh(args: RefreshDTO) {
        return await refresh(args, {
            jwtService: this.jwtService,
            userModel: this.userModel
        });
    }
}
 