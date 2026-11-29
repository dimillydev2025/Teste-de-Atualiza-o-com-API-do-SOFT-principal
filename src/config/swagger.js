const swaggerJsdoc = require('swagger-jsdoc');

const options = {
  definition: {
    openapi: '3.0.3',
    info: {
      title: 'Soft RH API',
      version: '1.0.0',
      description: 'API REST para cadastro e gerenciamento de funcionários do sistema Soft RH.'
    },
    servers: [
      {
        url: '/',
        description: 'Servidor atual'
      }
    ],
    components: {
      schemas: {
        Funcionario: {
          type: 'object',
          required: ['nome', 'email', 'cargo', 'departamento', 'dataAdmissao'],
          properties: {
            _id: {
              type: 'string',
              example: '665f1a2b3c4d5e6f7890abcd'
            },
            nome: {
              type: 'string',
              minLength: 3,
              maxLength: 120,
              example: 'Ana Souza'
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'ana.souza@empresa.com.br'
            },
            cargo: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              example: 'Analista de Recursos Humanos'
            },
            departamento: {
              type: 'string',
              minLength: 2,
              maxLength: 80,
              example: 'RH'
            },
            dataAdmissao: {
              type: 'string',
              format: 'date',
              example: '2024-03-15'
            },
            salario: {
              type: 'number',
              minimum: 0,
              example: 5500
            },
            telefone: {
              type: 'string',
              maxLength: 30,
              example: '+55 11 99999-1234'
            },
            status: {
              type: 'string',
              enum: ['ativo', 'ferias', 'afastado'],
              example: 'ativo'
            },
            createdAt: {
              type: 'string',
              format: 'date-time'
            },
            updatedAt: {
              type: 'string',
              format: 'date-time'
            }
          }
        },
        FuncionarioInput: {
          type: 'object',
          required: ['nome', 'email', 'cargo', 'departamento', 'dataAdmissao'],
          properties: {
            nome: {
              type: 'string',
              minLength: 3,
              maxLength: 120,
              example: 'Ana Souza'
            },
            email: {
              type: 'string',
              format: 'email',
              example: 'ana.souza@empresa.com.br'
            },
            cargo: {
              type: 'string',
              minLength: 2,
              maxLength: 100,
              example: 'Analista de Recursos Humanos'
            },
            departamento: {
              type: 'string',
              minLength: 2,
              maxLength: 80,
              example: 'RH'
            },
            dataAdmissao: {
              type: 'string',
              format: 'date',
              example: '2024-03-15'
            },
            salario: {
              type: 'number',
              minimum: 0,
              example: 5500
            },
            telefone: {
              type: 'string',
              maxLength: 30,
              example: '+55 11 99999-1234'
            },
            status: {
              type: 'string',
              enum: ['ativo', 'ferias', 'afastado'],
              example: 'ativo'
            }
          }
        },
        Erro: {
          type: 'object',
          properties: {
            message: {
              type: 'string',
              example: 'Funcionário não encontrado.'
            }
          }
        }
      }
    }
  },
  apis: ['./src/routes/*.js']
};

module.exports = swaggerJsdoc(options);
