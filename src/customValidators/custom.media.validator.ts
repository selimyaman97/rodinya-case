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
    Media
} from "src/database/interfaces/media";

@ValidatorConstraint({
    name: "media"
})
@Injectable()
export class CustomMediaValidation implements ValidatorConstraintInterface {
    constructor(
        @Inject("MEDIA_MODEL")
        private mediaModel: Model<Media>
    ) {}

    async validate(data: string | string[]): Promise<boolean> {
        let success = false;

        if (Array.isArray(data)) {
            for (let i = 0; i < data.length; i++) {
                success = await this.mediaModel.findById(data[i]);

                if(!success) break;                
            }
        } else {
            success = await this.mediaModel.findById(data);
        }

        if (!success) {
            return false;
        }

        return true;
    }
}
