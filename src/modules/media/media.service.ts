import "dotenv/config";
import {
    Injectable,
    Inject
} from "@nestjs/common";
import {
    Model
} from "mongoose";

// Actions
import {
    handleMediaPermissions,
    getMediaPermissions,
    uploadCallback,
    getMyMedias,
    deleteMedia,
    getMedia
} from "./actions";

// Interfaces
import {
    Media 
} from "src/database/interfaces/media";

// DTO's
import {
    HandleMediaPermissionsDTO 
} from "./dto/request/handle.media.permissions.dto";
import {
    GetMediaPermissionsDTO 
} from "./dto/request/get.media.permissions.dto";
import {
    UploadCallbackDTO 
} from "./dto/request/upload.callback.dto";
import {
    DeleteMediaDTO 
} from "./dto/request/delete.media.dto";
import {
    GetMediaDTO 
} from "./dto/request/get.media.dto";
import {
    ContextDTO 
} from "./dto/request/context.dto";

@Injectable()
export class MediaService {
    constructor(
        @Inject("MEDIA_MODEL")
            private mediaModel: Model<Media>
    ) { }
    
    async uploadCallback(args: UploadCallbackDTO, context: ContextDTO) {
        return await uploadCallback(args, {
            mediaModel: this.mediaModel
        }, context);
    }
    
    async getMyMedias(context: ContextDTO) {
        return await getMyMedias(context, {
            mediaModel: this.mediaModel
        });
    }
    
    async getMedia(args: GetMediaDTO) {
        return await getMedia(args, {
            mediaModel: this.mediaModel
        });
    }
    
    async deleteMedia(args: DeleteMediaDTO, context: ContextDTO) {
        return await deleteMedia(args, {
            mediaModel: this.mediaModel
        }, context);
    }
    
    async handleMediaPermissions(args: HandleMediaPermissionsDTO, context: ContextDTO) {
        return await handleMediaPermissions(args, {
            mediaModel: this.mediaModel
        }, context);
    }
    
    async getMediaPermissions(args: GetMediaPermissionsDTO, context: ContextDTO) {
        return await getMediaPermissions(args, {
            mediaModel: this.mediaModel
        }, context);
    }
}
 