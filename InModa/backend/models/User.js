const db = require('./db');
const { hashPassword } = require('../utils/auth');

class User {
    static create(name, email, password, callback) {
        const hashed = hashPassword(password);
        const sql = `INSERT INTO Users (name, email, password) VALUES (?, ?, ?)`;
        db.run(sql, [name, email, hashed], function(err) {
            callback(err, this.lastID);
        });
    }

    static findByEmail(email, callback) {
        const sql = `SELECT * FROM Users WHERE email = ?`;
        db.get(sql, [email], (err, row) => {
            callback(err, row);
        });
    }

    static getAll(callback) {
        const sql = `SELECT id, name, email FROM Users`;
        db.all(sql, [], (err, rows) => {
            callback(err, rows);
        });
    }
}

module.exports = User;
