// o app tem as configuracoes do servidor, como as rotas, o cors e o body parser

import express from "express"; // Importa o módulo Express para criar o servidor web
import cors from "cors"; // Importa o módulo CORS para habilitar o Cross-Origin Resource Sharing, permitindo que o servidor aceite requisições de outros domínios
import routes from "./routes";
import { serve, setup } from "swagger-ui-express"; // Importa os módulos necessários para configurar a documentação da API usando Swagger UI Express
import packageJson from "../package.json"; // Importa o arquivo package.json para acessar a versão da aplicação, que será usada na documentação da API
import swaggerConfig from "../config/swaggerConfig";

//Inicializa o express  
const app = express(); // Cria uma instância do Express para configurar o servidor

//Define regras do servidor

app.use(express.json()); // Permite o servidor entender requisições com corpo em JSON
app.use(express.urlencoded({ extended: true })); // Permite o servidor entender requisições com corpo em JSON e URL-encoded
app.use(cors()); // Habilita o CORS para permitir requisições de outros domínios

app.use(routes); // Rota de teste para verificar se o servidor está funcionando

// Configura a documnetação

app.use("/docs", serve, setup({
    openapi: "3.2.0",
    info: {
        title: packageJson.name,
        version: packageJson.version,
        description: packageJson.description
    },
    servers: [
        {
            url: "http://localhost:8080",
        },
    ],
    paths: {
        "/": swaggerConfig.initialRoute,
        "/alunos": swaggerConfig.alunosRoutesNoId,

    },
    tags: [
        {
            name: "Rota Inicial",
            description: "Checar funcionamento do servidor",
        },
        {
            name: "Alunos",
            description: "CRUD de alunos",
        },
    ],
    components: {
        schemas: {
            Alunos: swaggerConfig.alunosSchema,
        },
    }
}));


export default app; 