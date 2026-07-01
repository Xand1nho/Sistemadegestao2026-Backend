const alunosSchema = {
    type: "object",
    properties: {
        id: { type: "integer" },
        nome: { type: "string" },
        idade: { type: "integer" },
        cpf: { type: "integer" },
        email: { type: "string" },
        createdAt: {
            type: "string",
            format: "date",
        },
        updatedAt: {
            type: "string",
            format: "date",
        },
        cursos: {
            type: "array",
            items: {
                type: "object",
                properties: {
                    id: { type: "integer" },
                    nome: { type: "string" },
                    professor: { type: "string" },
                    cargaHoraria: { type: "integer" },
                    descricao: { type: "string" },
                    createdAt: {
                        type: "string",
                        format: "date",
                    },
                    updatedAt: {
                        type: "string",
                        format: "date",
                    },
                },
            },
        },
    },
};

const initialRoute = {
    get: {
        tags: ["Rota Inicial"],
        summary: "Rota inicial",
        responses: {
            200: {
                description: "Sucesso",
                content: {
                    "application/json": {
                        schema: {
                            type: "object",
                            properties: {
                                success: {
                                    type: "boolean",
                                },
                            },
                            example: {
                                success: true,
                            },
                        },
                    },
                },
            },
        },
    },
};

const alunosRoutesNoId = {
    get: {
        tags: ["Alunos"],
        summary: "Lista de alunos",
        responses: {
            200: {
                description: "Lista recebida",
                content: {
                    "application/json": {
                        schema: {
                            type: "array",
                            items: {
                                $ref: "#/components/schemas/Aluno",
                            },
                        },
                        example: [
                            {
                                id: 1,
                                nome: "Alexandre",
                                idade: 15,
                                cpf: 12345678987,
                                email: "alexandre@gmail.com",
                                createdAt: "2026-05-04T11:29:00.588Z",
                                updatedAt: "2026-05-04T11:29:00.588Z",
                                cursos: [
                                    {
                                        id: 1,
                                        nome: "Desenvolvimento de sistemas",
                                        professor: "Marco",
                                        cargaHoraria: 200,
                                        descricao: "Backend e Frontend",
                                        createdAt: "2026-05-04T11:29:00.588Z",
                                        updatedAt: "2026-05-04T11:29:00.588Z",
                                    },
                                ],
                            },
                        ],
                    },
                },
            },
        },
    },

    post: {
        tags: ["Alunos"],
        summary: "Criar aluno",
        requestBody: {
            required: true,
            content: {
                "application/json": {
                    schema: {
                        type: "object",
                        properties: {
                            nome: { type: "string" },
                            idade: { type: "integer" },
                            cpf: { type: "integer" },
                            email: { type: "string" },
                        },
                    },

                    example: {
                        nome: "Alexandre",
                        idade: 15,
                        cpf: 12345678987,
                        email: "alexandre@gmail.com",
                    },
                },
            },
        },
        responses: {
            201: {
                description: "Aluno criado",
                content: {
                    "application/json": {
                        schema: {
                            $ref: "#/components/schemas/Aluno",
                        },
                        example: {
                            id: 1,
                            nome: "Alexandre",
                            idade: 15,
                            cpf: 12345678987,
                            email: "alexandre@gmail.com",
                            createdAt: "2026-05-04T11:29:00.588Z",
                            updatedAt: "2026-05-04T11:29:00.588Z",
                        },
                    },
                },
            },
        },
    },
};

export default {
    alunosSchema,
    initialRoute,
    alunosRoutesNoId,
};