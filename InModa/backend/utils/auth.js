const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const SECRET = 'inmoda_secret';

function hashPassword(password) {
    return bcrypt.hashSync(password, 10);
}

function comparePassword(password, hash) {
    return bcrypt.compareSync(password, hash);
}

function generateToken(user) {
    return jwt.sign({ id: user.id, email: user.email }, SECRET, { expiresIn: '2h' });
}

function verifyToken(token) {
    return jwt.verify(token, SECRET);
}

module.exports = { hashPassword, comparePassword, generateToken, verifyToken };
