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
    HandleMediaPermissionsDTO 
} from "../../dto/request/handle.media.permissions.dto";
import {
    ContextDTO 
} from "../../dto/request/context.dto";

const handleMediaPermissions = async (args: HandleMediaPermissionsDTO, services: {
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

    if (args.userId === context.userId) {
        return {
            isError: true,
            message: "Medya sahibi izinleri değiştirilemez.",
            code: HttpStatus.BAD_REQUEST
        };
    }

    if (args.action === "add") {
        const isUserAlreadyAllowed = media.allowedUserIds.includes(new mongoose.Types.ObjectId(args.userId));

        if (isUserAlreadyAllowed) {
            return {
                message: "Kullanıcı zaten izinli.",
                code: HttpStatus.ACCEPTED
            };
        }

        let allowedUsers = media.allowedUserIds;
        allowedUsers.push(new mongoose.Types.ObjectId(args.userId));

        await services.mediaModel.findByIdAndUpdate(args.id, {
            allowedUserIds: allowedUsers
        });
    } else {
        const isUserAllowed = media.allowedUserIds.includes(new mongoose.Types.ObjectId(args.userId));

        if (!isUserAllowed) {
            return {
                message: "Kullanıcı zaten izinli değil.",
                code: HttpStatus.ACCEPTED
            };
        }

        let allowedUsers = media.allowedUserIds.filter(e => e.toString() !== args.userId);

        await services.mediaModel.findByIdAndUpdate(args.id, {
            allowedUserIds: allowedUsers
        });
    }

    return {
        message: "Başarılı.",
        code: HttpStatus.OK
    };
};
export default handleMediaPermissions;
