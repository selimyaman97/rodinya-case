import {
    HttpStatus 
} from "@nestjs/common";
import {
    Model 
} from "mongoose";

//Interfaces
import {
    RegisterDTO 
} from "../../dto/request/register.dto";

//DTO's
import {
    User 
} from "src/database/interfaces/user";

const register = async (args: RegisterDTO, services: {
    userModel: Model<User>;
}) => {
    const isMailInUse = await services.userModel.exists({
        email: args.email
    });

    if (isMailInUse) {
        return {
            isError: true,
            message: "E-posta adresi sistemde kayıtlı.",
            code: HttpStatus.CONFLICT
        };
    }

    const newUser = new services.userModel({
        email: args.email,
        passwordHash: args.password
    });

    if (args.role) {
        newUser.role = args.role;
    }
    
    await newUser.save();

    return {
        message: "Kayıt başarılı.",
        code: HttpStatus.OK
    };
};
export default register;
