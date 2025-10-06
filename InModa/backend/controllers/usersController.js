const User = require('../models/User');
const { comparePassword, generateToken } = require('../utils/auth');

exports.register = (req, res) => {
    const { name, email, password } = req.body;
    User.create(name, email, password, (err, id) => {
        if (err) return res.status(400).json({ message: 'Error al registrar usuario', error: err });
        res.json({ message: 'Usuario registrado correctamente', id });
    });
};

exports.login = (req, res) => {
    const { email, password } = req.body;
    User.findByEmail(email, (err, user) => {
        if (err || !user) return res.status(400).json({ message: 'Usuario no encontrado' });
        if (!comparePassword(password, user.password)) return res.status(401).json({ message: 'Contraseña incorrecta' });
        const token = generateToken(user);
        res.json({ message: 'Login exitoso', token });
    });
};

exports.getUsers = (req, res) => {
    User.getAll((err, users) => {
        if (err) return res.status(500).json({ message: 'Error al obtener usuarios', error: err });
        res.json(users);
    });
};
