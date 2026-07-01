import { NextFunction, Request, response, Response } from "express";
import jwt from "jsonwebtoken";
import { Funcionarios } from "../../generated/prisma/client";

    export function authentication(  // Aqui é onde a autenticação ocorre, vereficando o token jwt  e enviano do para as rota
        request: Request,
        reponse: Response,
        next: NextFunction,
    ) {
        try {  // Pega o token do header da requisição
            const authHeader = request.headers.authorization;
            
            if (!authHeader) { // Caso o token não exista, retorna um erro de não autenticado
                return reponse.status(401).json("Não autenticado");
            }
            
            // O token é enviado no COMO "Bearer token", então precisamos separar o token  "Bearer"
            const token = authHeader.split(" ")[1];

            const decoded = jwt.verify(token, process.env.JWT_SECRET!); 
            // @ts-ignore
            if(!request.body){ request.body = {};
        }

            request.body.user = decoded as Funcionarios;

            
            next();

        } catch (e) {
            console.error(e);
            return response.status(401).json("Não autenticado");
        }
    }