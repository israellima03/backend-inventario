import { HttpException, Injectable } from '@nestjs/common';

import { User } from '../admin/users/entities/user.entity';
import { UsersService } from '../admin/users/users.service';
import { loginAuthDto } from './dto/login-auth.dto';
import { JwtService } from '@nestjs/jwt';
import { access } from 'fs';

@Injectable()
export class AuthService {
    //creamos el constructeor que es lo primero
    constructor (
        private userService: UsersService,
        private jwtService: JwtService

    ){}

    async login(credenciales: loginAuthDto){
        const {email, password} =credenciales;
        //verificamos si existe el usuario
        const usuario = await this.userService.findOneByEmail(email);
        if(!usuario){
            return new HttpException('usuario no encontrado',404);
        }
        //verificamos el password
        const verificarPass = usuario.password == password;
        if(!verificarPass){
            throw new HttpException('contraseña incorrecta',401);
        }

        const payload = { email: email, id:usuario.id}
        const token = this.jwtService.sign(payload);

        return {access_token: token, user:usuario}


        
   }
}
