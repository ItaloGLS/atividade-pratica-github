const jwt = require('jsonwebtoken');

const SECRET_KEY = 'minha_chave_secreta_super_segura';

/**
 * Autentica um usuário e gera um token JWT.
 * @param {Object} user - Objeto do usuário (ex: { id: 1, username: 'admin' })
 * @returns {string} Token JWT
 */
function generateToken(user) {
    const payload = {
        id: user.id,
        username: user.username
    };
    
    // O token expira em 1 hora
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: '1h' });
    return token;
}

/**
 * Verifica se um token JWT é válido.
 * @param {string} token - Token JWT para verificar
 * @returns {Object|null} Payload decodificado se válido, null caso contrário
 */
function verifyToken(token) {
    try {
        const decoded = jwt.verify(token, SECRET_KEY);
        return decoded;
    } catch (error) {
        console.error('Token inválido ou expirado:', error.message);
        return null;
    }
}

module.exports = {
    generateToken,
    verifyToken
};
