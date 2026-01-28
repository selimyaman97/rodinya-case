import "dotenv/config";
import {
    ExecutionContext,
    HttpException,
    CanActivate,
    Injectable,
    HttpStatus
} from "@nestjs/common";
import {
    JwtService 
} from "@nestjs/jwt";

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private jwtService: JwtService) {}

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers["authorization"];

        if (!authHeader) return false;
        const [type, token] = authHeader.split(" ");

        if (type !== "Bearer" || !token) return false;

        try {
            const payload = this.jwtService.verify(token, {
                secret: process.env.JWT_ACCESS_SECRET,
            });

            request.context = payload;
            return true;
        } catch {
            throw new HttpException({
                message: "Geçersiz oturum.",
                code: HttpStatus.UNAUTHORIZED
            }, HttpStatus.UNAUTHORIZED);
        }
    }
}

