const { Router } = require('express');

const { getJogadores, addJogador, updateJogador, deleteJogador, getJogadorPorId } = require('../controllers/jogadorController');
const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasJogadores = new Router();

rotasJogadores.route('/jogador')
    .get(verificaJWT, getJogadores)
    .post(verificaJWT, addJogador)
    .put(verificaJWT, updateJogador)

rotasJogadores.route('/jogador/:id')
    .get(verificaJWT, getJogadorPorId)
    .delete(verificaJWT, verificaAdmin, deleteJogador)

module.exports = { rotasJogadores };
