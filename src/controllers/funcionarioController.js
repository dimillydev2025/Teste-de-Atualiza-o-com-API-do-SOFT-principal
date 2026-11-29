const Funcionario = require('../models/Funcionario');

async function criarFuncionario(req, res) {
  const funcionario = await Funcionario.create(req.body);
  res.status(201).json(funcionario);
}

async function listarFuncionarios(req, res) {
  const funcionarios = await Funcionario.find().sort({ createdAt: -1 });
  res.status(200).json(funcionarios);
}

async function buscarFuncionario(req, res) {
  const funcionario = await Funcionario.findById(req.params.id);

  if (!funcionario) {
    return res.status(404).json({ message: 'Funcionário não encontrado.' });
  }

  return res.status(200).json(funcionario);
}

async function atualizarFuncionario(req, res) {
  const funcionario = await Funcionario.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true, runValidators: true, context: 'query' }
  );

  if (!funcionario) {
    return res.status(404).json({ message: 'Funcionário não encontrado.' });
  }

  return res.status(200).json(funcionario);
}

async function excluirFuncionario(req, res) {
  const funcionario = await Funcionario.findByIdAndDelete(req.params.id);

  if (!funcionario) {
    return res.status(404).json({ message: 'Funcionário não encontrado.' });
  }

  return res.status(200).json({ message: 'Funcionário removido com sucesso.' });
}

module.exports = {
  criarFuncionario,
  listarFuncionarios,
  buscarFuncionario,
  atualizarFuncionario,
  excluirFuncionario
};
