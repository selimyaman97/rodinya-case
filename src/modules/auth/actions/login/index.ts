import {
    HttpStatus 
} from "@nestjs/common";
import {
    JwtService 
} from "@nestjs/jwt";
import {
    Model 
} from "mongoose";

//Interfaces
import {
    LoginDTO 
} from "../../dto/request/login.dto";

//DTO's
import {
    User 
} from "src/database/interfaces/user";

const login = async (args: LoginDTO, services: {
    userModel: Model<User>;
    jwtService: JwtService;
}) => {
    const user = await services.userModel.findOne({
        email: args.email
    });

    if (!user) {
        return {
            isError: true,
            message: "Yanlış kullanıcı bilgisi.",
            code: HttpStatus.NOT_FOUND
        };
    }

    if (user.passwordHash !== args.password) {
        return {
            isError: true,
            message: "Yanlış kullanıcı bilgisi.",
            code: HttpStatus.NOT_FOUND
        };
    }

    const accessToken = services.jwtService.sign({
        userId: user._id,
        email: user.email,
        role: user.role
    }, {
        secret: process.env.JWT_ACCESS_SECRET,
        expiresIn: "4h"
    });

    const refreshToken = services.jwtService.sign({
        userId: user._id,
        email: user.email,
        role: user.role
    }, {
        secret: process.env.JWT_REFRESH_SECRET,
        expiresIn: "30d"
    });

    await services.userModel.findByIdAndUpdate(user._id, {
        refreshToken: refreshToken
    });

    return {
        message: "Giriş başarılı.",
        code: HttpStatus.OK,
        payload: {
            accessToken,
            refreshToken,
            userMail: user.email
        }
    };
};
export default login;
