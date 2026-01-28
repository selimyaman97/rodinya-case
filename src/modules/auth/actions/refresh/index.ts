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
    RefreshDTO 
} from "../../dto/request/refresh.dto";

//DTO's
import {
    User 
} from "src/database/interfaces/user";

const refresh = async (args: RefreshDTO, services: {
    userModel: Model<User>;
    jwtService: JwtService;
}) => {
    let validatedToken;

    const user = await services.userModel.findOne({
        refreshToken: args.token
    });

    if (!user) {
        return {
            isError: true,
            message: "Geçersiz token.",
            code: HttpStatus.UNAUTHORIZED
        };
    }

    try {
        validatedToken = await services.jwtService.verifyAsync(args.token, {
            secret: process.env.JWT_REFRESH_SECRET
        });
    } catch (err) {
        return {
            isError: true,
            message: "Geçersiz token.",
            code: HttpStatus.UNAUTHORIZED
        };
    }

    if (!validatedToken || !validatedToken.userID) {
        return {
            isError: true,
            message: "Geçersiz token.",
            code: HttpStatus.UNAUTHORIZED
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
        message: "Başarılı.",
        code: HttpStatus.OK,
        payload: {
            accessToken,
            refreshToken
        }
    };
};
export default refresh;
