import {
    HttpStatus 
} from "@nestjs/common";
import {
    Model 
} from "mongoose";

//Interfaces
import {
    User 
} from "src/database/interfaces/user";

//DTO's
import {
    ContextDTO 
} from "../../dto/request/context.dto";

const me = async (context: ContextDTO, services: {
    userModel: Model<User>;
}) => {
    const user = await services.userModel.findById(context.userId);

    return {
        message: "Başarılı.",
        code: HttpStatus.OK,
        payload: {
            _id: user._id.toString(),
            email: user.email,
            role: user.role
        }
    };
};
export default me;
