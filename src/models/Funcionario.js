const mongoose = require('mongoose');

const funcionarioSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: [true, 'O nome é obrigatório.'],
    trim: true,
    minlength: [3, 'O nome deve ter pelo menos 3 caracteres.'],
    maxlength: [120, 'O nome deve ter no máximo 120 caracteres.']
  },
  email: {
    type: String,
    required: [true, 'O email é obrigatório.'],
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'Informe um email válido.']
  },
  cargo: {
    type: String,
    required: [true, 'O cargo é obrigatório.'],
    trim: true,
    minlength: [2, 'O cargo deve ter pelo menos 2 caracteres.'],
    maxlength: [100, 'O cargo deve ter no máximo 100 caracteres.']
  },
  departamento: {
    type: String,
    required: [true, 'O departamento é obrigatório.'],
    trim: true,
    minlength: [2, 'O departamento deve ter pelo menos 2 caracteres.'],
    maxlength: [80, 'O departamento deve ter no máximo 80 caracteres.']
  },
  dataAdmissao: {
    type: Date,
    required: [true, 'A data de admissão é obrigatória.']
  },
  salario: {
    type: Number,
    min: [0, 'O salário não pode ser negativo.'],
    default: 0
  },
  telefone: {
    type: String,
    trim: true,
    maxlength: [30, 'O telefone deve ter no máximo 30 caracteres.']
  },
  status: {
    type: String,
    enum: {
      values: ['ativo', 'ferias', 'afastado'],
      message: 'O status deve ser ativo, ferias ou afastado.'
    },
    default: 'ativo'
  }
}, {
  timestamps: true,
  versionKey: false
});

module.exports = mongoose.model('Funcionario', funcionarioSchema);
