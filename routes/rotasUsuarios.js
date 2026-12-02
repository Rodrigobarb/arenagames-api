const { Router } = require('express');

const { cadastraUsuario, getMeusDados, updateMeusDados } = require('../controllers/usuarioController');
const { verificaJWT } = require('../controllers/segurancaController');

const rotasUsuarios = new Router();

// criar conta: não precisa estar logado
rotasUsuarios.route('/usuario/cadastro')
    .post(cadastraUsuario)

// dados do usuário logado
rotasUsuarios.route('/usuario')
    .get(verificaJWT, getMeusDados)
    .put(verificaJWT, updateMeusDados)

module.exports = { rotasUsuarios };
