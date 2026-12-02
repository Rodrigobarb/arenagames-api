const { autenticaUsuarioDB, autenticaUsuarioGoogleDB } = require('../usecases/segurancaUseCases');
require("dotenv-safe").config();
const jwt = require('jsonwebtoken');
const { OAuth2Client } = require('google-auth-library');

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

// Login com Google: o frontend manda o token (credential) que o Google gerou.
// A API confere com o Google se ele é válido e depois gera o NOSSO token JWT.
const loginGoogle = async (request, response) => {
    try {
        const clientId = process.env.GOOGLE_CLIENT_ID;
        if (!clientId) {
            return response.status(500).json({ auth: false, message: 'Login com Google não configurado na API.' });
        }
        const client = new OAuth2Client(clientId);
        const ticket = await client.verifyIdToken({
            idToken: request.body.credential,
            audience: clientId
        });
        const dadosGoogle = ticket.getPayload();
        if (!dadosGoogle.email_verified) {
            return response.status(401).json({ auth: false, message: 'Email do Google não verificado.' });
        }
        const usuario = await autenticaUsuarioGoogleDB(dadosGoogle.email, dadosGoogle.name || dadosGoogle.email);
        const token = geraToken(usuario);
        return response.json({ auth: true, token: token });
    } catch (err) {
        return response.status(401).json({ auth: false, message: 'Erro ao autenticar com o Google: ' + err });
    }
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
    login, loginGoogle, verificaJWT, verificaAdmin, geraToken
}
