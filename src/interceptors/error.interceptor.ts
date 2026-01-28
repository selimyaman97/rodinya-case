import {
    ExecutionContext,
    NestInterceptor,
    HttpException,
    CallHandler,
    Injectable,
    HttpStatus
} from "@nestjs/common";
import {
    Observable,
    throwError,
    tap
} from "rxjs";

const statusCodes = [
    100,
    101,
    102,
    103,
    200,
    201,
    202,
    203,
    204,
    205,
    206,
    300,
    301,
    302,
    303,
    304,
    307,
    308,
    400,
    401,
    402,
    403,
    404,
    405,
    406,
    407,
    408,
    409,
    410,
    411,
    412,
    413,
    414,
    415,
    416,
    417,
    418,
    421,
    422,
    424,
    428,
    429,
    500,
    501,
    502,
    503,
    504,
    505
];

const doException = (err) => {
    if (err.response) {
        throw new HttpException(err.response.message, err.response.statusCode);
    }

    if (Array.isArray(err)) {
        const resp = err[0];

        if (resp.isError) {
            delete resp.isError;
        }

        if(statusCodes.findIndex(e => e === resp.code) !== -1) {
            throw new HttpException(resp, resp.code ? +resp.code : HttpStatus.INTERNAL_SERVER_ERROR);
        }

        throw new HttpException(resp, HttpStatus.INTERNAL_SERVER_ERROR);
    }

    if (err.isError) {
        delete err.isError;
    }

    if (statusCodes.findIndex(e => e === err.code) !== -1) {
        if(err.code) {
            throw new HttpException(err, +err.code);
        } else {
            throw new HttpException({
                message: "Birşeyler ters gitti.",
                code: HttpStatus.INTERNAL_SERVER_ERROR
            }, HttpStatus.INTERNAL_SERVER_ERROR);
        }
    }

    throw new HttpException("Birşeyler ters gitti.", HttpStatus.INTERNAL_SERVER_ERROR);
};

@Injectable()
export class ErrorInterceptor implements NestInterceptor {
    async intercept(context: ExecutionContext, next: CallHandler<any>): Promise<Observable<any>> {
        return next.handle().pipe(
            tap({
                next: (val) => {
                    if (val.isError) {
                        return throwError(doException(val));
                    }

                    return val;
                },
                error: (err) => {
                    return throwError(doException(err));
                }
            })
        );
    }
}
