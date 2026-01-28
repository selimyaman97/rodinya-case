import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    HttpStatus 
} from "@nestjs/common";

class MePayloadDTO {
    @ApiProperty({
        type: "string",
        example: "6979cff471b0891dbf5256c0"
    })
        _id: string;

    @ApiProperty({
        type: "string",
        example: "selimyaman@gmail.com"
    })
        email: string;

    @ApiProperty({
        type: "string",
        example: "user"
    })
        role: string;
}

export class SuccessMeResponseDTO {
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
        type: MePayloadDTO
    })
        payload: MePayloadDTO;
}
