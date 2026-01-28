import {
    ApiProperty 
} from "@nestjs/swagger";
import {
    HttpStatus 
} from "@nestjs/common";

class GetMyMediasPayloadDTO {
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
        type: "string",
        example: "./uploads1769590772142-983793595.jpg"
    })
        filePath: string;

    @ApiProperty({
        type: "number",
        example: 1120812
    })
        size: number;

    @ApiProperty({
        type: "string",
        example: "2024-03-25T01:14:33.434+00:00",
        format: "ISO String"
    })
        createdAt: string;
}

export class SuccessGetMyMediasResponseDTO {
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
        type: [GetMyMediasPayloadDTO]
    })
        payload: GetMyMediasPayloadDTO[];
}
