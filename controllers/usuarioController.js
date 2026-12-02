const { cadastraUsuarioDB, getUsuarioPorEmailDB, updateUsuarioDB } = require('../usecases/usuarioUseCases');
const { geraToken } = require('./segurancaController');

// criar conta (rota pública)
const cadastraUsuario = async (request, response) => {
    await cadastraUsuarioDB(request.body)
        .then(data => response.status(200).json({
            status: "success", message: "Usuário cadastrado! Agora faça o login.",
            objeto: data
        }))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));
}

// meus dados: usa o email que está no token, assim um usuário
// nunca consegue ver os dados de outro
const getMeusDados = async (request, response) => {
    await getUsuarioPorEmailDB(request.usuario.email)
        .then(data => response.status(200).json(data))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));
}

const updateMeusDados = async (request, response) => {
    await updateUsuarioDB(request.usuario.email, request.body)
        .then(data => response.status(200).json({
            status: "success", message: "Dados alterados",
            objeto: data,
            // token novo para o nome atualizado aparecer no menu
            token: geraToken(data)
        }))
        .catch(err => response.status(400).json({
            status: 'error',
            message: err
        }));
}

module.exports = {
    cadastraUsuario, getMeusDados, updateMeusDados
}
