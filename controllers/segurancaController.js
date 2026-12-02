const { autenticaUsuarioDB } = require('../usecases/segurancaUseCases');
require("dotenv-safe").config();
const jwt = require('jsonwebtoken');

// gera o token com os dados do usuário (sem a senha)
const geraToken = (usuario) => {
    return jwt.sign({ usuario }, process.env.SECRET, {
        expiresIn: 3600 // expira em 1 hora
    });
}

const login = async (request, response) => {
    await autenticaUsuarioDB(request.body)
        .then(usuario => {
            const token = geraToken(usuario);
            return response.json({ auth: true, token: token })
        })
        .catch(err => response.status(401).json({ auth: false, message: err }));
}

// verificação do token
function verificaJWT(request, response, next) {
    const token = request.headers['authorization'];
    if (!token) return response.status(401).json({ auth: false, message: 'Nenhum token recebido.' });

    jwt.verify(token, process.env.SECRET, function (err, decoded) {
        if (err) return response.status(401).json({ auth: false, message: 'Erro ao autenticar o token.' });
        // Se o token for válido, salva no request para uso posterior
        request.usuario = decoded.usuario;
        next();
    });
}

// autorização: só administrador ('A') pode continuar
// (usado nas rotas de DELETE, depois do verificaJWT)
function verificaAdmin(request, response, next) {
    if (request.usuario.tipo !== 'A') {
        return response.status(403).json({
            status: 'error',
            message: 'Somente administradores podem remover registros.'
        });
    }
    next();
}

module.exports = {
    login, verificaJWT, verificaAdmin, geraToken
}
