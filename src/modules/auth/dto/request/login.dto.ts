import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    IsDefined,
    IsEmail,
    IsHash
} from "class-validator";

export class LoginDTO {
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
}
