import {
    HttpStatus 
} from "@nestjs/common";
import {
    Model 
} from "mongoose";

//Interfaces
import {
    Media 
} from "src/database/interfaces/media";

//DTO's
import {
    GetMediaDTO 
} from "../../dto/request/get.media.dto";

const getMedia = async (args: GetMediaDTO, services: {
    mediaModel: Model<Media>;
}) => {
    const media = await services.mediaModel.findById(args.id);

    return {
        message: "Başarılı.",
        code: HttpStatus.OK,
        payload: {
            _id: media._id.toString(),
            fileName: media.fileName,
            filePath: media.filePath,
            mimeType: media.mimeType,
            size: media.size,
            createdAt: media.createdAt
        }
    };
};
export default getMedia;
