import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    HttpStatus 
} from "@nestjs/common";

class LoginPayloadDTO {
    @ApiProperty({
        type: "string",
        format: "JWT Token"
    })
        accessToken: string;

    @ApiProperty({
        type: "string",
        format: "JWT Token"
    })
        refreshToken: string;

    @ApiProperty({
        type: "string",
        example: "mselimyaman@gmail.com"
    })
        userMail: string;
}

export class SuccessLoginResponseDTO {
    @ApiProperty({
        type: "string"
    })
        message: string;

    @ApiProperty({
        type: "number",
        format: "HTTPStatus"
    })
        code: HttpStatus;

    @ApiProperty({
        type: LoginPayloadDTO
    })
        payload: LoginPayloadDTO;
}
