import {
    ValidatorConstraintInterface,
    ValidatorConstraint
} from "class-validator";
import {
    Injectable,
    Inject
} from "@nestjs/common";
import {
    Model
} from "mongoose";
import {
    User
} from "src/database/interfaces/user";

@ValidatorConstraint({
    name: "user"
})
@Injectable()
export class CustomUserValidation implements ValidatorConstraintInterface {
    constructor(
        @Inject("USER_MODEL")
        private userModel: Model<User>
    ) {}

    async validate(data: string | string[]): Promise<boolean> {
        let success = false;

        if (Array.isArray(data)) {
            for (let i = 0; i < data.length; i++) {
                success = await this.userModel.findById(data[i]);

                if(!success) break;                
            }
        } else {
            success = await this.userModel.findById(data);
        }

        if (!success) {
            return false;
        }

        return true;
    }
}
