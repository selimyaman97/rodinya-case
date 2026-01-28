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
    GetMediaPermissionsDTO 
} from "../../dto/request/get.media.permissions.dto";
import {
    ContextDTO 
} from "../../dto/request/context.dto";

const getMediaPermissions = async (args: GetMediaPermissionsDTO, services: {
    mediaModel: Model<Media>;
}, context: ContextDTO) => {
    const media = await services.mediaModel.findById(args.id, {
        ownerId: 1
    });

    if (media.ownerId.toString() !== context.userId) {
        return {
            isError: true,
            message: "Yetkisiz erişim.",
            code: HttpStatus.FORBIDDEN
        };
    }
        
    let filter =  [
        {
            $match: {
                _id: new mongoose.Types.ObjectId(args.id)
            }
        },
        {
            $lookup: {
                from: "users",
                let: {
                    userIds: "$allowedUserIds"
                },
                pipeline: [
                    {
                        $match: {
                            $expr: {
                                $in: ["$_id", "$$userIds"]
                            }
                        }
                    },
                    {
                        $project: {
                            email: 1,
                            role: 1
                        }
                    }
                ],
                as: "allowedUsers"
            }
        },
        {
            $project: {
                fileName: 1,
                allowedUsers: 1
            }
        }
    ];

    const _permissions = await services.mediaModel.aggregate(filter);
    const permissions = _permissions[0];

    return {
        message: "Başarılı.",
        code: HttpStatus.OK,
        payload: permissions
    };
};
export default getMediaPermissions;
