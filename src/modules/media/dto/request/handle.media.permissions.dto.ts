import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    IsDefined,
    IsString,
    Validate,
    IsIn
} from "class-validator";

//Custom Validators
import {
    CustomObjectIdValidation 
} from "src/customValidators/custom.object.id.validator";
import {
    CustomMediaValidation 
} from "src/customValidators/custom.media.validator";
import {
    CustomUserValidation 
} from "src/customValidators/custom.user.validator";

export class HandleMediaPermissionsDTO {
    @ApiProperty({
        type: "string",
        example: "6979cff471b0891dbf5256c0",
        required: true
    })
    @Validate(CustomMediaValidation, {
        message: "Medya bulunamadı."
    })
    @Validate(CustomObjectIdValidation, {
        message: "Gerçersiz id."
    })
    @IsString()
    @IsDefined()
        id: string;

    @ApiProperty({
        type: "string",
        example: "6979cff471b0891dbf5256c0",
        required: true
    })
    @Validate(CustomUserValidation, {
        message: "Kullanıcı bulunamadı."
    })
    @Validate(CustomObjectIdValidation, {
        message: "Gerçersiz id."
    })
    @IsString()
    @IsDefined()
        userId: string;

    @ApiProperty({
        type: "string",
        example: "add",
        enum: [
            "delete",
            "add"
        ],
        required: true
    })
    @IsIn([
        "delete",
        "add"
    ])
    @IsString()
    @IsDefined()
        action: string;
}
