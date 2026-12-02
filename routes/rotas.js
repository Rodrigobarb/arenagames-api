const { Router } = require('express');

const { rotasJogos } = require('./rotasJogos');
const { rotasEquipes } = require('./rotasEquipes');
const { rotasJogadores } = require('./rotasJogadores');
const { rotasUsuarios } = require('./rotasUsuarios');
const { login } = require('../controllers/segurancaController');

const rotas = new Router();

rotas.use(rotasJogos);
rotas.use(rotasEquipes);
rotas.use(rotasJogadores);
rotas.use(rotasUsuarios);

// rota para fazer o login e pegar o JWT
rotas.route("/login")
    .post(login)

module.exports = rotas;
