import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    IsDefined,
    IsString,
    IsJWT
} from "class-validator";

export class RefreshDTO {
    @ApiProperty({
        type: "string",
        format: "JWT Token",
        required: true
    })
    @IsJWT()
    @IsString()
    @IsDefined()
        token: string;
}
