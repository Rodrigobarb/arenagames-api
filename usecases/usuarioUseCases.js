const { pool } = require('../config')
const Usuario = require('../entities/usuario')

// Cadastro feito pelo próprio usuário (tela "Criar conta").
// Quem se cadastra sempre vira usuário comum ('U').
const cadastraUsuarioDB = async (body) => {
    try {
        const { email, senha, telefone, nome } = body;
        const results = await pool.query(`INSERT INTO usuarios (email, senha, tipo, telefone, nome)
            VALUES ($1, $2, 'U', $3, $4)
            returning email, tipo, telefone, nome`,
            [email, senha, telefone, nome]);
        const usuario = results.rows[0];
        return new Usuario(usuario.email, usuario.tipo, usuario.telefone, usuario.nome);
    } catch (err) {
        // 23505 = chave primária repetida (email já cadastrado)
        if (err.code === '23505') {
            throw "Já existe um usuário com este email.";
        }
        throw "Erro ao cadastrar o usuário: " + err;
    }
}

// Busca os dados do usuário logado (o email vem do token, não da tela)
const getUsuarioPorEmailDB = async (email) => {
    try {
        const results = await pool.query(`SELECT * FROM usuarios WHERE email = $1`, [email]);
        if (results.rowCount == 0) {
            throw "Usuário não encontrado";
        }
        const usuario = results.rows[0];
        return new Usuario(usuario.email, usuario.tipo, usuario.telefone, usuario.nome);
    } catch (err) {
        throw "Erro ao recuperar o usuário: " + err;
    }
}

// Altera os dados do usuário logado. Se a senha vier vazia, mantém a atual.
// O tipo não pode ser alterado pelo próprio usuário.
const updateUsuarioDB = async (email, body) => {
    try {
        const { senha, telefone, nome } = body;
        let results;
        if (senha && senha.length > 0) {
            results = await pool.query(`UPDATE usuarios SET senha = $2, telefone = $3, nome = $4
                WHERE email = $1 returning email, tipo, telefone, nome`,
                [email, senha, telefone, nome]);
        } else {
            results = await pool.query(`UPDATE usuarios SET telefone = $2, nome = $3
                WHERE email = $1 returning email, tipo, telefone, nome`,
                [email, telefone, nome]);
        }
        if (results.rowCount == 0) {
            throw "Usuário não encontrado";
        }
        const usuario = results.rows[0];
        return new Usuario(usuario.email, usuario.tipo, usuario.telefone, usuario.nome);
    } catch (err) {
        throw "Erro ao alterar o usuário: " + err;
    }
}

module.exports = {
    cadastraUsuarioDB, getUsuarioPorEmailDB, updateUsuarioDB
}
