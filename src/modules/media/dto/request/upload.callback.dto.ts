import {
    IsDefined,
    IsNumber,
    IsString
} from "class-validator";

export class UploadCallbackDTO {
    @IsString()
    @IsDefined()
        fileName: string;

    @IsString()
    @IsDefined()
        filePath: string;

    @IsString()
    @IsDefined()
        mimeType: string;

    @IsNumber()
    @IsDefined()
        size: number;
}
