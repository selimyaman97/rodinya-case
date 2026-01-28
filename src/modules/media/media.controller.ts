import "dotenv/config";
import {
    ParamBody 
} from "src/decorators/param.body.decorator";
import * as mime from "mime-types";
import {
    FileInterceptor 
} from "@nestjs/platform-express";
import {
    MediaService
} from "./media.service";
import {
    ApiUnauthorizedResponse,
    ApiForbiddenResponse,
    ApiNotFoundResponse,
    ApiBearerAuth,
    ApiOkResponse,
    ApiTags
} from "@nestjs/swagger";
import * as fs from "fs";
import {
    UseInterceptors,
    StreamableFile,
    UploadedFile,
    Controller,
    HttpStatus,
    UseGuards,
    Delete,
    Param,
    Post,
    Req,
    Get
} from "@nestjs/common";
import {
    diskStorage 
} from "multer";

//Guards
import {
    MediaPermissionGuard 
} from "src/guards/media.permission.guard";
import {
    AuthGuard 
} from "src/guards/auth.guard";

//Request DTO's
import {
    HandleMediaPermissionsDTO 
} from "./dto/request/handle.media.permissions.dto";
import {
    GetMediaPermissionsDTO 
} from "./dto/request/get.media.permissions.dto";
import {
    DeleteMediaDTO 
} from "./dto/request/delete.media.dto";
import {
    GetMediaDTO 
} from "./dto/request/get.media.dto";

//Response DTO's
import {
    SuccessGetMyMediasResponseDTO 
} from "./dto/response/success.get.my.medias.response.dto";
import {
    SuccessGetMediaPermissionsResponseDTO 
} from "./dto/response/success.get.media.permissions.dto";
import {
    SuccessGetMediaResponseDTO 
} from "./dto/response/success.get.media.response.dto";
import {
    SuccessResponseDTO 
} from "./dto/response/success.response.dto";

@ApiBearerAuth("jwt-auth")
@ApiUnauthorizedResponse({
    description: "Geçersiz oturum." 
})
@ApiForbiddenResponse({
    description: "Yetkisiz erişim" 
})
@ApiNotFoundResponse({
    description: "Dosya bulunamadı" 
})
@UseGuards(AuthGuard)
@Controller("media")
export class MediaController {
    constructor(
        private mediaService: MediaService
    ) { }

    @ApiTags("Media")
    @UseInterceptors(
        FileInterceptor("file", {
            limits: {
                fileSize: Number(process.env.MAX_FILE_SIZE),
            },
            fileFilter: (req, file, callback) => {
                if (!file.mimetype) {
                    req.fileError = {
                        isError: true,
                        message: "Geçersiz dosya tipi.",
                        code: HttpStatus.BAD_REQUEST
                    };

                    callback(null, false);
                    return false;
                }

                if (file.mimetype !== "image/jpeg") {
                    req.fileError = {
                        isError: true,
                        message: "Geçersiz dosya tipi.",
                        code: HttpStatus.BAD_REQUEST
                    };

                    callback(null, false);
                    return false;
                }

                callback(null, true);
                return true;
            },
            storage: diskStorage({
                destination: process.env.UPLOAD_DIR,
                filename: (req, file, callback) => {
                    const uniqueSuffix = Date.now() + "-" + Math.round(Math.random() * 1e9);
                    const extension = mime.extension(file.mimetype);
                    callback(null, `${uniqueSuffix}.${extension}`);
                }
            })
        })
    )
    @Post("upload")
    async upload(@UploadedFile() file: Express.Multer.File, @Req() req: any) {
        if (req.fileError) {
            return req.fileError;
        }

        return this.mediaService.uploadCallback({
            fileName: file.filename,
            filePath: process.env.UPLOAD_DIR + "/" + file.filename,
            mimeType: file.mimetype,
            size: file.size
        }, req.context);
    }

    @ApiTags("Media")
    @Get(":id/download")
    @UseGuards(MediaPermissionGuard)
    download(@Req() req: any): StreamableFile {
        const media = req.media;

        const stream = fs.createReadStream(media.filePath);

        return new StreamableFile(stream, {
            type: media.mimeType,
            disposition: `attachment; filename="${media.fileName}"`
        });
    }

    @ApiTags("Media")
    @ApiOkResponse({
        type: SuccessGetMyMediasResponseDTO
    })
    @Get("my")
    async getMyMedias(@Req() req: any) {
        return this.mediaService.getMyMedias(req.context);
    }

    @ApiTags("Media")
    @ApiOkResponse({
        type: SuccessGetMediaResponseDTO
    })
    @UseGuards(MediaPermissionGuard)
    @Get(":id")
    async getMedia(@Param() args: GetMediaDTO) {
        return this.mediaService.getMedia(args);
    }

    @ApiTags("Media")
    @ApiOkResponse({
        type: SuccessResponseDTO
    })
    @Delete(":id")
    async deleteMedia(@Param() args: DeleteMediaDTO, @Req() req: any) {
        return this.mediaService.deleteMedia(args, req.context);
    }

    @ApiTags("Media")
    @ApiOkResponse({
        type: SuccessResponseDTO
    })
    @Post(":id/permissions")
    async handleMediaPermissions(@ParamBody() args: HandleMediaPermissionsDTO, @Req() req: any) {
        return this.mediaService.handleMediaPermissions(args, req.context);
    }

    @ApiTags("Media")
    @ApiOkResponse({
        type: SuccessGetMediaPermissionsResponseDTO
    })
    @Get(":id/permissions")
    async getMediaPermissions(@Param() args: GetMediaPermissionsDTO, @Req() req: any) {
        return this.mediaService.getMediaPermissions(args, req.context);
    }
}
