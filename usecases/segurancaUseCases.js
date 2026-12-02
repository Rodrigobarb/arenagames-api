const { pool } = require('../config')
const Usuario = require('../entities/usuario')

const autenticaUsuarioDB = async (body) => {
    try {
        const { email, senha } = body
        const results = await pool.query(`SELECT * FROM usuarios WHERE email = $1 AND senha = $2`,
            [email, senha]);
        if (results.rowCount == 0) {
            throw "Usuário ou senha inválidos";
        }
        const usuario = results.rows[0];
        return new Usuario(usuario.email, usuario.tipo, usuario.telefone, usuario.nome);
    } catch (err) {
        throw "Erro ao autenticar o usuário: " + err;
    }
}

// Login com Google: o email já foi confirmado pelo Google.
// Se o usuário ainda não existe, cria como usuário comum ('U'), sem senha.
const autenticaUsuarioGoogleDB = async (email, nome) => {
    try {
        let results = await pool.query(`SELECT * FROM usuarios WHERE email = $1`, [email]);
        if (results.rowCount == 0) {
            results = await pool.query(`INSERT INTO usuarios (email, senha, tipo, telefone, nome)
                VALUES ($1, null, 'U', '', $2)
                returning *`, [email, nome]);
        }
        const usuario = results.rows[0];
        return new Usuario(usuario.email, usuario.tipo, usuario.telefone, usuario.nome);
    } catch (err) {
        throw "Erro ao autenticar com o Google: " + err;
    }
}

module.exports = {
    autenticaUsuarioDB, autenticaUsuarioGoogleDB
}
