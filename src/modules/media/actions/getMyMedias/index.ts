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
    ContextDTO 
} from "../../dto/request/context.dto";

const getMyMedias = async (context: ContextDTO, services: {
    mediaModel: Model<Media>;
}) => {
    const medias = await services.mediaModel.find({
        ownerId: context.userId
    });

    let payload = [];
    medias.forEach((media) => {
        payload.push({
            _id: media._id.toString(),
            fileName: media.fileName,
            filePath: media.filePath,
            size: media.size,
            createdAt: media.createdAt
        });
    });

    return {
        message: "Başarılı.",
        code: HttpStatus.OK,
        payload
    };
};
export default getMyMedias;
