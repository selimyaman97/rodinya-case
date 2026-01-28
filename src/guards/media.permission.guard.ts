import {
    ExecutionContext,
    HttpException,
    CanActivate,
    Injectable, 
    HttpStatus,
    Inject
} from "@nestjs/common";
import mongoose, {
    Model 
} from "mongoose";
import {
    Media 
} from "src/database/interfaces/media";

@Injectable()
export class MediaPermissionGuard implements CanActivate {
    constructor(
        @Inject("MEDIA_MODEL")
        private readonly mediaModel: Model<Media>
    ) {}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const req = context.switchToHttp().getRequest();

        const user = req.context;
        const mediaId = req.params.id;
        const media = await this.mediaModel.findById(mediaId);

        if (!media) {
            return false;
        }

        const isHavePermission = media.ownerId.toString() === user.userId || media.allowedUserIds.includes(new mongoose.Types.ObjectId(user.userId));

        if (isHavePermission) {
            req.media = media;
        } else {
            throw new HttpException({
                message: "Yetkisiz erişim.",
                code: HttpStatus.FORBIDDEN
            }, HttpStatus.FORBIDDEN);
        }
        
        return true;
    }
}
