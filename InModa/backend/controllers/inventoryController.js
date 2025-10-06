const Inventory = require('../models/Inventory');

exports.addInventory = (req, res) => {
    const { product_id, quantity } = req.body;
    Inventory.add(product_id, quantity, (err, id) => {
        if (err) return res.status(400).json({ message: 'Error al actualizar inventario', error: err });
        res.json({ message: 'Inventario actualizado', id });
    });
};

exports.getInventory = (req, res) => {
    Inventory.getAll((err, inventory) => {
        if (err) return res.status(500).json({ message: 'Error al obtener inventario', error: err });
        res.json(inventory);
    });
};
