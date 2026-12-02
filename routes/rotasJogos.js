const { Router } = require('express');

const { getJogos, addJogo, updateJogo, deleteJogo, getJogoPorId } = require('../controllers/jogoController');
const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasJogos = new Router();

rotasJogos.route('/jogo')
    .get(verificaJWT, getJogos)
    .post(verificaJWT, addJogo)
    .put(verificaJWT, updateJogo)

rotasJogos.route('/jogo/:id')
    .get(verificaJWT, getJogoPorId)
    .delete(verificaJWT, verificaAdmin, deleteJogo)

module.exports = { rotasJogos };
