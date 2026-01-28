import mongoose from "mongoose";
import {
    ValidatorConstraintInterface,
    ValidatorConstraint
} from "class-validator";
import {
    Injectable
} from "@nestjs/common";

@ValidatorConstraint({
    name: "_id"
})
@Injectable()
export class CustomObjectIdValidation implements ValidatorConstraintInterface {
    async validate(data: string | string[]): Promise<boolean> {
        let success = false;

        if (Array.isArray(data)) {
            for (let i = 0; i < data.length; i++) {
                success = mongoose.Types.ObjectId.isValid(data[i]);

                if (!success) break;
            }
        } else {
            success = mongoose.Types.ObjectId.isValid(data);
        }

        if (!success) {
            return false;
        }

        return true;
    }
}
