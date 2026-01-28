import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    HttpStatus 
} from "@nestjs/common";

class RefreshPayloadDTO {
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
}

export class SuccessRefreshResponseDTO {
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
        type: RefreshPayloadDTO
    })
        payload: RefreshPayloadDTO;
}
