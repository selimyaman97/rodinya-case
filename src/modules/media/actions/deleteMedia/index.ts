import {
    HttpStatus 
} from "@nestjs/common";
import {
    Model 
} from "mongoose";
import {
    promises as fs 
} from "fs";

//Interfaces
import {
    Media 
} from "src/database/interfaces/media";

//DTO's
import {
    DeleteMediaDTO 
} from "../../dto/request/delete.media.dto";
import {
    ContextDTO 
} from "../../dto/request/context.dto";

const deleteMedia = async (args: DeleteMediaDTO, services: {
    mediaModel: Model<Media>;
}, context: ContextDTO) => {
    const media = await services.mediaModel.findById(args.id);
    
    if (media.ownerId.toString() !== context.userId) {
        return {
            isError: true,
            message: "Yetkisiz erişim.",
            code: HttpStatus.FORBIDDEN
        };
    }
    
    try {
        await services.mediaModel.findByIdAndDelete(args.id);
        await fs.unlink(media.filePath);
    } catch (err) {
        return {
            isError: true,
            message: err.message,
            code: HttpStatus.INTERNAL_SERVER_ERROR
        };
    }

    return {
        message: "Başarılı.",
        code: HttpStatus.OK
    };
};
export default deleteMedia;