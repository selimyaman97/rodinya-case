import {
    ArgumentMetadata,
    PipeTransform,
    HttpStatus,
    Injectable,
    Type
} from "@nestjs/common";
import {
    plainToClass
} from "class-transformer";
import {
    validate
} from "class-validator";

@Injectable()
export class CustomValidationPipe implements PipeTransform<any> {
    async transform(value: any, metadata: ArgumentMetadata) {
        const {
            metatype 
        } = metadata;

        if (!metatype || !this.toValidate(metatype)) {
            return value;
        }
    
        const object = plainToClass(metatype, value);
        const errors = await validate(object);

        let errorsMessage = "";
        let errorsPayload = {
        };

        const recursiveErrorHandler = (error) => {
            if (error.constraints) {
                if (!errorsPayload[error.property]) {
                    errorsPayload[error.property] = {
                    };
                }
                Object.assign(errorsPayload[error.property], error.constraints);

                errorsMessage += `${errorsMessage.length ? " " : ""}` + error.property + ": ";
                Object.keys(error.constraints).forEach((err, index) => {
                    errorsMessage += (error.constraints[err] + `${index >= errors.length - 1 ? "" : ", "}`);
                });
                errorsMessage += ";";
            }
            if (error.children) {
                error.children.forEach(c_err => {
                    recursiveErrorHandler(c_err);
                });
            }
        };

        if(errors.length > 0) {            
            errors.forEach(error => {
                recursiveErrorHandler(error);
            });

            throw {
                isError: true,
                message: errorsMessage,
                code: HttpStatus.BAD_REQUEST,
                payload: errorsPayload
            };
            
        }
        return value;
    }

    private toValidate(metatype: Type<any>): boolean {
        const types: any[] = [String, Boolean, Number, Array, Object];
        return !types.includes(metatype);
    }
}
