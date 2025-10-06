const db = require('./db');

class Product {
    static create(name, category, price, callback) {
        const sql = `INSERT INTO Products (name, category, price) VALUES (?, ?, ?)`;
        db.run(sql, [name, category, price], function(err) {
            callback(err, this.lastID);
        });
    }

    static getAll(callback) {
        const sql = `SELECT * FROM Products`;
        db.all(sql, [], (err, rows) => {
            callback(err, rows);
        });
    }
}

module.exports = Product;
