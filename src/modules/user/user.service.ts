import "dotenv/config";
import {
    Injectable,
    Inject
} from "@nestjs/common";
import {
    Model
} from "mongoose";

// Actions
import {
    me 
} from "./actions";

// Interfaces
import {
    User 
} from "src/database/interfaces/user";

// DTO's
import {
    ContextDTO 
} from "./dto/request/context.dto";

@Injectable()
export class UserService {
    constructor(
        @Inject("USER_MODEL")
        private userModel: Model<User>
    ) { }

    async me(context: ContextDTO) {
        return await me(context, {
            userModel: this.userModel
        });
    }
}
 