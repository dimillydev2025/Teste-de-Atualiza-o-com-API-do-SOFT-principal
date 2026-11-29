function notFoundHandler(req, res) {
  res.status(404).json({ message: 'Rota não encontrada.' });
}

function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  if (error.name === 'ValidationError' || error.name === 'CastError' || error.code === 11000) {
    const message = error.code === 11000
      ? 'Já existe um funcionário cadastrado com este email.'
      : error.message;
    return res.status(400).json({ message });
  }

  if (error.type === 'entity.parse.failed') {
    return res.status(400).json({ message: 'O corpo da requisição deve conter JSON válido.' });
  }

  console.error('Erro na API:', error);
  return res.status(500).json({ message: 'Erro interno do servidor.' });
}

module.exports = { notFoundHandler, errorHandler };
