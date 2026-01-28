import {
    createParamDecorator,
    ExecutionContext 
} from "@nestjs/common";

export const ParamBody = createParamDecorator(
    (data: unknown, ctx: ExecutionContext) => {
        const req = ctx.switchToHttp().getRequest();
        return {
            ...req.body,
            ...req.params,
        };
    }
);
