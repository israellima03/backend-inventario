import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Observable } from "rxjs";
import { jwtConstants } from "./constants";

@Injectable()
export class authGuard implements CanActivate{
    constructor(private jwtService: JwtService){}

    async canActivate(
        contex: ExecutionContext,
    ):Promise<boolean>{
        const request = contex.switchToHttp().getRequest();
        const [type, token] = request.headers.authorization?.split('')??[];
        
        if(!token){
            throw new UnauthorizedException();
        }
        try{
            const payload = await this.jwtService.verifyAsync(token, {secret: jwtConstants.secret});
            request['user']= payload;      
        }catch(error){
            throw new UnauthorizedException();
        }
        return true;
        
    }
}