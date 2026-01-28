import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    HttpStatus 
} from "@nestjs/common";

export class SuccessResponseDTO {
    @ApiProperty({
        type: "string",
        example: "Başarılı."
    })
        message: string;

    @ApiProperty({
        type: "number",
        format: "HTTPStatus",
        example: 200
    })
        code: HttpStatus;
}
