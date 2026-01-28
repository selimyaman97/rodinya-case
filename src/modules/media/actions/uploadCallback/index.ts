import {
    HttpStatus 
} from "@nestjs/common";
import mongoose, {
    Model 
} from "mongoose";

//Interfaces
import {
    Media 
} from "src/database/interfaces/media";

//DTO's
import {
    UploadCallbackDTO 
} from "../../dto/request/upload.callback.dto";
import {
    ContextDTO 
} from "../../dto/request/context.dto";

const uploadCallback = async (args: UploadCallbackDTO, services: {
    mediaModel: Model<Media>;
}, context: ContextDTO) => {
    const newMedia = new services.mediaModel({
        ownerId: new mongoose.Types.ObjectId(context.userId),
        fileName: args.fileName,
        filePath: args.filePath,
        mimeType: args.mimeType,
        size: args.size
    });

    await newMedia.save();

    return {
        message: "Dosya yüklendi.",
        code: HttpStatus.OK
    };
};
export default uploadCallback;
