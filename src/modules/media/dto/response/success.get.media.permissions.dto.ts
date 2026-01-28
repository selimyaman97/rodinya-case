import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    HttpStatus 
} from "@nestjs/common";

class GetMediaPermissionsPayloadAllowedUsersDTO {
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

class GetMediaPermissionsPayloadDTO {
    @ApiProperty({
        type: "string",
        example: "6979cff471b0891dbf5256c0"
    })
        _id: string;

    @ApiProperty({
        type: "string",
        example: "1769590772142-983793595.jpg"
    })
        fileName: string;

    @ApiProperty({
        type: [GetMediaPermissionsPayloadAllowedUsersDTO]
    })
        allowedUsers: GetMediaPermissionsPayloadAllowedUsersDTO[];
}

export class SuccessGetMediaPermissionsResponseDTO {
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
        type: GetMediaPermissionsPayloadDTO
    })
        payload: GetMediaPermissionsPayloadDTO;
}
