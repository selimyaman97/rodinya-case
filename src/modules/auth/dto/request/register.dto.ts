import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    IsOptional,
    IsDefined,
    IsString,
    IsEmail,
    IsHash,
    IsIn
} from "class-validator";

export class RegisterDTO {
    @ApiProperty({
        type: "string",
        example: "mselimyaman@gmail.com",
        required: true
    })
    @IsEmail()
    @IsDefined()
        email: string;

    @ApiProperty({
        type: "string",
        example: "8a3e29fe736f564e9abbd9b27e87d51d",
        format: "md5",
        required: true
    })
    @IsHash("md5")
    @IsDefined()
        password: string;

    @ApiProperty({
        type: "string",
        example: "admin",
        required: false
    })
    @IsIn([
        "admin",
        "user"
    ])
    @IsString()
    @IsOptional()
        role: "admin" | "user";
}
