const Product = require('../models/Product');

exports.addProduct = (req, res) => {
    const { name, category, price } = req.body;
    Product.create(name, category, price, (err, id) => {
        if (err) return res.status(400).json({ message: 'Error al agregar producto', error: err });
        res.json({ message: 'Producto agregado', id });
    });
};

exports.getProducts = (req, res) => {
    Product.getAll((err, products) => {
        if (err) return res.status(500).json({ message: 'Error al obtener productos', error: err });
        res.json(products);
    });
};
