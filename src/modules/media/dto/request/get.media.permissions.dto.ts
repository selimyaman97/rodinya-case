import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    IsDefined,
    IsString,
    Validate
} from "class-validator";

//Custom Validators
import {
    CustomObjectIdValidation 
} from "src/customValidators/custom.object.id.validator";
import {
    CustomMediaValidation 
} from "src/customValidators/custom.media.validator";

export class GetMediaPermissionsDTO {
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
}
