const db = require('./db');

class Inventory {
    static add(product_id, quantity, callback) {
        const sql = `INSERT INTO Inventory (product_id, quantity) VALUES (?, ?)`;
        db.run(sql, [product_id, quantity], function(err) {
            callback(err, this.lastID);
        });
    }

    static getAll(callback) {
        const sql = `SELECT Inventory.id, Products.name AS product, Inventory.quantity
                     FROM Inventory
                     JOIN Products ON Inventory.product_id = Products.id`;
        db.all(sql, [], (err, rows) => {
            callback(err, rows);
        });
    }
}

module.exports = Inventory;
