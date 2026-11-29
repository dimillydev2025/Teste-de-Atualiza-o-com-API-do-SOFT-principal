const express = require('express');
const controller = require('../controllers/funcionarioController');

const router = express.Router();
const asyncHandler = (handler) => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

/**
 * @swagger
 * /api/funcionarios:
 *   post:
 *     summary: Cadastra um funcionário
 *     tags: [Funcionários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FuncionarioInput'
 *           example:
 *             nome: Ana Souza
 *             email: ana.souza@empresa.com.br
 *             cargo: Analista de Recursos Humanos
 *             departamento: RH
 *             dataAdmissao: '2024-03-15'
 *             salario: 5500
 *             telefone: '+55 11 99999-1234'
 *             status: ativo
 *     responses:
 *       201:
 *         description: Funcionário criado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Funcionario'
 *       400:
 *         description: Dados inválidos ou email já cadastrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *       500:
 *         description: Erro interno do servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *   get:
 *     summary: Lista todos os funcionários
 *     tags: [Funcionários]
 *     responses:
 *       200:
 *         description: Lista de funcionários.
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Funcionario'
 *       500:
 *         description: Erro interno do servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 */
router.route('/')
  .post(asyncHandler(controller.criarFuncionario))
  .get(asyncHandler(controller.listarFuncionarios));

/**
 * @swagger
 * /api/funcionarios/{id}:
 *   parameters:
 *     - in: path
 *       name: id
 *       required: true
 *       description: ID MongoDB do funcionário.
 *       schema:
 *         type: string
 *         pattern: '^[0-9a-fA-F]{24}$'
 *       example: 665f1a2b3c4d5e6f7890abcd
 *   get:
 *     summary: Busca um funcionário pelo ID
 *     tags: [Funcionários]
 *     responses:
 *       200:
 *         description: Funcionário encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Funcionario'
 *       400:
 *         description: ID inválido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *       404:
 *         description: Funcionário não encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *       500:
 *         description: Erro interno do servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *   put:
 *     summary: Atualiza um funcionário pelo ID
 *     tags: [Funcionários]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/FuncionarioInput'
 *           example:
 *             nome: Ana Souza
 *             email: ana.souza@empresa.com.br
 *             cargo: Coordenadora de RH
 *             departamento: RH
 *             dataAdmissao: '2024-03-15'
 *             salario: 6500
 *             telefone: '+55 11 99999-1234'
 *             status: ativo
 *     responses:
 *       200:
 *         description: Funcionário atualizado com sucesso.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Funcionario'
 *       400:
 *         description: ID ou dados inválidos.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *       404:
 *         description: Funcionário não encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *       500:
 *         description: Erro interno do servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *   delete:
 *     summary: Remove um funcionário pelo ID
 *     tags: [Funcionários]
 *     responses:
 *       200:
 *         description: Funcionário removido com sucesso.
 *         content:
 *           application/json:
 *             example:
 *               message: Funcionário removido com sucesso.
 *       400:
 *         description: ID inválido.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *       404:
 *         description: Funcionário não encontrado.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 *       500:
 *         description: Erro interno do servidor.
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Erro'
 */
router.route('/:id')
  .get(asyncHandler(controller.buscarFuncionario))
  .put(asyncHandler(controller.atualizarFuncionario))
  .delete(asyncHandler(controller.excluirFuncionario));

module.exports = router;
