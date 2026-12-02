const { Router } = require('express');

const { getEquipes, addEquipe, updateEquipe, deleteEquipe, getEquipePorId } = require('../controllers/equipeController');
const { verificaJWT, verificaAdmin } = require('../controllers/segurancaController');

const rotasEquipes = new Router();

rotasEquipes.route('/equipe')
    .get(verificaJWT, getEquipes)
    .post(verificaJWT, addEquipe)
    .put(verificaJWT, updateEquipe)

rotasEquipes.route('/equipe/:id')
    .get(verificaJWT, getEquipePorId)
    .delete(verificaJWT, verificaAdmin, deleteEquipe)

module.exports = { rotasEquipes };
